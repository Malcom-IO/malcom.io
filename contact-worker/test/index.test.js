import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import worker from '../src/index.js';

const env = { TURNSTILE_SECRET: 's', RESEND_API_KEY: 'k', MAIL_TO: 'to@example.com', MAIL_FROM: 'from@example.com' };
const valid = { name: 'Ada', email: 'ada@example.com', subject: 'Hello', body: 'A message', website: '', token: 't' };
const realFetch = globalThis.fetch;

let emails;
let resendAuth;
let verifyCalls;
let turnstile;
let resend;

beforeEach(() => {
  emails = [];
  verifyCalls = 0;
  turnstile = () => Response.json({ success: true });
  resend = () => Response.json({ id: '1' });
  globalThis.fetch = async (url, init) => {
    if (String(url).startsWith('https://challenges.cloudflare.com/')) {
      verifyCalls++;
      assert.equal(init.body.get('secret'), env.TURNSTILE_SECRET);
      assert.equal(init.body.get('response'), valid.token);
      return turnstile();
    }
    if (String(url) === 'https://api.resend.com/emails') {
      emails.push(JSON.parse(init.body));
      resendAuth = init.headers.Authorization;
      return resend();
    }
    throw new Error(`unexpected request to ${url}`);
  };
});
afterEach(() => {
  globalThis.fetch = realFetch;
});

const post = (body, headers = {}) =>
  worker.fetch(new Request('https://worker.test/', { method: 'POST', body, headers }), env);
const submit = (changes = {}) => post(JSON.stringify({ ...valid, ...changes }));

test('sends a valid message', async () => {
  const res = await submit();
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { success: true });
  assert.equal(emails.length, 1);
  assert.equal(verifyCalls, 1);
  assert.equal(resendAuth, `Bearer ${env.RESEND_API_KEY}`);
  assert.equal(emails[0].to, env.MAIL_TO);
  assert.equal(emails[0].from, env.MAIL_FROM);
  assert.equal(emails[0].reply_to, 'ada@example.com');
  assert.equal(emails[0].subject, '[malcom.io] Hello');
  assert.equal(emails[0].text, 'From: Ada <ada@example.com>\n\nA message');
});

test('accepts a null subject, which the form sends after a reset', async () => {
  assert.equal((await submit({ subject: null, website: null })).status, 200);
  assert.equal(emails[0].subject, '[malcom.io] New contact message');
});

test('accepts every field at its limit, in a multi-byte script', async () => {
  const res = await submit({ name: '名'.repeat(200), subject: '題'.repeat(200), body: '字'.repeat(10_000) });
  assert.equal(res.status, 200);
});

test('accepts addresses the form accepts', async () => {
  for (const email of ["o'brien+tag@example.co.uk", 'ada@localhost']) {
    assert.equal((await submit({ email })).status, 200, email);
  }
});

const refused = [
  ['null', 'null', 400, 'Invalid request'],
  ['a list', '[]', 400, 'Invalid request'],
  ['a number', '7', 400, 'Invalid request'],
  ['broken JSON', '{', 400, 'Invalid request'],
  ['a blank message', JSON.stringify({ ...valid, body: '  \n' }), 400, 'Please fill in your name, email, and message.'],
  ['a name that is not text', JSON.stringify({ ...valid, name: { a: 1 } }), 400, 'Please fill in your name, email, and message.'],
  ['a malformed email', JSON.stringify({ ...valid, email: 'nope' }), 400, 'Please enter a valid email address.'],
  ['two emails', JSON.stringify({ ...valid, email: 'a@example.com,b@example.com' }), 400, 'Please enter a valid email address.'],
  ['a long name', JSON.stringify({ ...valid, name: 'x'.repeat(201) }), 400, 'Your message is too long.'],
  ['a long email', JSON.stringify({ ...valid, email: `${'x'.repeat(250)}@a.co` }), 400, 'Your message is too long.'],
  ['a long subject', JSON.stringify({ ...valid, subject: 'x'.repeat(201) }), 400, 'Your message is too long.'],
  ['a long message', JSON.stringify({ ...valid, body: 'x'.repeat(10_001) }), 400, 'Your message is too long.'],
  ['an oversized request', JSON.stringify({ ...valid, body: 'x'.repeat(200_000) }), 413, 'Your message is too long.'],
];
for (const [what, body, status, message] of refused) {
  test(`refuses ${what} without calling anyone`, async () => {
    const res = await post(body);
    assert.equal(res.status, status);
    assert.equal((await res.json()).error, message);
    assert.equal(verifyCalls, 0);
    assert.equal(emails.length, 0);
  });
}

test('refuses on the declared size alone', async () => {
  assert.equal((await post(JSON.stringify(valid), { 'Content-Length': '200000' })).status, 413);
});

test('keeps the name and subject on one line', async () => {
  await submit({ name: 'Ada\r\nBcc: x@example.com', subject: 'Hi\nthere' });
  assert.equal(emails[0].subject, '[malcom.io] Hi there');
  assert.match(emails[0].text, /^From: Ada Bcc: x@example.com <ada@example.com>\n\n/);
});

test('drops a filled honeypot quietly', async () => {
  assert.equal((await submit({ website: 'spam' })).status, 200);
  assert.equal(emails.length, 0);
});

test('never emails when Turnstile says no, breaks or is unreachable', async () => {
  turnstile = () => Response.json({ success: false });
  assert.equal((await submit()).status, 400);
  turnstile = () => new Response('<html>', { status: 500 });
  assert.equal((await submit()).status, 502);
  turnstile = () => {
    throw new Error('down');
  };
  assert.equal((await submit()).status, 502);
  assert.equal(emails.length, 0);
});

test('reports a failed send', async () => {
  resend = () => new Response('{}', { status: 422 });
  assert.equal((await submit()).status, 502);
  resend = () => {
    throw new Error('down');
  };
  assert.equal((await submit()).status, 502);
});

test('answers preflight for the site only', async () => {
  const ask = (Origin) => worker.fetch(new Request('https://worker.test/', { method: 'OPTIONS', headers: { Origin } }), env);
  assert.equal((await ask('https://malcom.io')).headers.get('Access-Control-Allow-Origin'), 'https://malcom.io');
  assert.equal((await ask('https://evil.example')).headers.get('Access-Control-Allow-Origin'), 'https://www.malcom.io');
});
