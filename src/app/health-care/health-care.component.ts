import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QuillquestShellComponent } from '../quillquest/quillquest-shell.component';

/**
 * The index of Marcus's health care writing: one card per idea, newest work
 * added at the bottom. Not studio marketing; each page under it says whether
 * it explains or argues.
 */
@Component({
  selector: 'app-health-care',
  imports: [RouterLink, QuillquestShellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './health-care.scss',
  template: `
    <app-quillquest-shell [crumbs]="[{ label: 'Health care ideas' }]">
      <section class="hc-hero">
        <div class="container">
          <div class="hc-narrow">
            <p class="eyebrow eyebrow--hero">Side projects &middot; Marcus Malcom</p>
            <h1 class="hc-title">Health care is a mess. Here are some ideas.</h1>
            <p class="lead-lg mb-0">
              Explainers, proposals and the numbers behind them, from twenty-seven years of
              building health care software. Some pages take no position. Some are my opinion
              and say so.
            </p>
            <p class="hc-invite">
              Everything here is open to correction. If you know this better than I do,
              <a [routerLink]="[]" fragment="help">show me where I am wrong</a>.
            </p>
          </div>
        </div>
      </section>

      <section class="section hc-index-section">
        <div class="container">
          <nav class="hc-index" aria-label="The six ideas">
            <h2>Six ideas, in short</h2>
            <ol>
              <li>
                <a routerLink="/oregon-universal-health-plan"><span aria-hidden="true">1</span><span>Oregon’s Universal Health Plan, explained <small>Public coverage for everyone in the state, paid for with taxes</small></span></a>
              </li>
              <li>
                <a routerLink="/health-care/insurance-reforms"><span aria-hidden="true">2</span><span>Ten changes to medical insurance <small>Rules that help whoever ends up paying</small></span></a>
              </li>
              <li>
                <a routerLink="/health-care/public-option"><span aria-hidden="true">3</span><span>What a public option would actually take <small>Government-backed insurance sold next to private insurance</small></span></a>
              </li>
              <li>
                <a routerLink="/health-care/medicare-step-up"><span aria-hidden="true">4</span><span>Medicare Step-Up <small>A fuller Medicare anyone could choose</small></span></a>
              </li>
              <li>
                <a routerLink="/health-care/health-records"><span aria-hidden="true">5</span><span>Getting health records out <small>Three changes so records move on request</small></span></a>
              </li>
              <li>
                <a routerLink="/health-care/direct-primary-care"><span aria-hidden="true">6</span><span>Direct primary care for everyone <small>A doctor with time for you, without paying twice</small></span></a>
              </li>
            </ol>
          </nav>
          <div class="hc-ideas">
            <a class="brand-card glow glow-left hc-idea" routerLink="/oregon-universal-health-plan">
              <div>
                <span class="card-eyebrow">1 &middot; Explainer &middot; Takes no position</span>
                <h2>Oregon's Universal Health Plan, explained</h2>
                <p>
                  Public coverage for everyone in the state, paid for with new taxes
                  instead of premiums. What it covers, the five tax models side by side, and a
                  calculator for what your household would pay.
                </p>
                <span class="hc-idea-go">Read the explainer <span aria-hidden="true">&rarr;</span></span>
              </div>
              <div class="hc-figures" aria-hidden="true">
                <div><strong>5</strong><span>tax models, none chosen yet</span></div>
                <div><strong>$30&ndash;39B</strong><span>a year in taxes to replace premiums, 2032 estimate</span></div>
                <div><strong>2032</strong><span>earliest it could be running</span></div>
              </div>
            </a>

            <a class="brand-card glow glow-blue glow-tl hc-idea" routerLink="/health-care/insurance-reforms">
              <div>
                <span class="card-eyebrow">2 &middot; Opinion &middot; Working draft</span>
                <h2>Ten changes to medical insurance</h2>
                <p>
                  Rules that would make insurance work better whoever ends up paying for it, from
                  capping hospital prices to faster approvals and denials that are easier to overturn.
                </p>
                <span class="hc-idea-go">Read the ten <span aria-hidden="true">&rarr;</span></span>
              </div>
              <div class="hc-figures" aria-hidden="true">
                <div><strong>10</strong><span>changes, hospital prices first</span></div>
                <div><strong>2.5&times;</strong><span>what private insurers pay hospitals vs. Medicare</span></div>
                <div><strong>&lt;1%</strong><span>of denied marketplace claims are appealed</span></div>
              </div>
            </a>

            <a class="brand-card glow glow-teal glow-br hc-idea" routerLink="/health-care/public-option">
              <div>
                <span class="card-eyebrow">3 &middot; Explainer &middot; Working draft</span>
                <h2>What a public option would actually take</h2>
                <p>
                  Government-backed insurance sold next to private insurance. The seven decisions that shape
                  one, what Medicare already has, and what Washington, Colorado and Nevada have
                  learned.
                </p>
                <span class="hc-idea-go">Read the explainer <span aria-hidden="true">&rarr;</span></span>
              </div>
              <div class="hc-figures" aria-hidden="true">
                <div><strong>7</strong><span>decisions that shape one</span></div>
                <div><strong>~10%</strong><span>cheaper, paying near Medicare rates</span></div>
                <div><strong>47%</strong><span>of Colorado's 2025 marketplace sign-ups chose its public option</span></div>
              </div>
            </a>

            <a class="brand-card glow glow-violet glow-bl hc-idea" routerLink="/health-care/medicare-step-up">
              <div>
                <span class="card-eyebrow">4 &middot; Opinion &middot; Working draft</span>
                <h2>Medicare Step&#8209;Up: a fuller Medicare anyone could choose</h2>
                <p>
                  A step-up Medicare with a yearly limit on costs that people not on Medicare
                  could buy. Anyone on Medicare can join it in any year, and then Medicare
                  Advantage is phased out.
                </p>
                <span class="hc-idea-go">Read the proposal <span aria-hidden="true">&rarr;</span></span>
              </div>
              <div class="hc-figures" aria-hidden="true">
                <div><strong>55%</strong><span>of people eligible are in Medicare Advantage</span></div>
                <div><strong>$76B</strong><span>projected extra Medicare spending on it in 2026</span></div>
                <div><strong>4</strong><span>states where Medigap must take anyone 65 and over</span></div>
              </div>
            </a>

            <a class="brand-card glow glow-amber glow-tl hc-idea" routerLink="/health-care/health-records">
              <div>
                <span class="card-eyebrow">5 &middot; Opinion &middot; Working draft</span>
                <h2>Getting health records out shouldn't be this hard</h2>
                <p>
                  The format, the law and the national network for sharing records already
                  exist. Joining is voluntary and most kinds of request can go unanswered. Three changes
                  that would fix that.
                </p>
                <span class="hc-idea-go">Read the proposal <span aria-hidden="true">&rarr;</span></span>
              </div>
              <div class="hc-figures" aria-hidden="true">
                <div><strong>48%</strong><span>of hospitals routinely find, send, receive and use outside records</span></div>
                <div><strong>2 of 6</strong><span>kinds of request must be answered</span></div>
                <div><strong>1 in 10</strong><span>patients redid a test for lack of results</span></div>
              </div>
            </a>

            <a class="brand-card glow glow-bl hc-idea" routerLink="/health-care/direct-primary-care">
              <div>
                <span class="card-eyebrow">6 &middot; Opinion &middot; Working draft</span>
                <h2>Direct primary care for everyone, not just people who can pay twice</h2>
                <p>
                  Direct primary care is a flat monthly fee paid to a doctor who has time for
                  you. Seven changes so insurance makes room for it and everyone can have
                  one.
                </p>
                <span class="hc-idea-go">Read the proposal <span aria-hidden="true">&rarr;</span></span>
              </div>
              <div class="hc-figures" aria-hidden="true">
                <div><strong>40 min</strong><span>a visit, practices say, against 13 to 16</span></div>
                <div><strong>$99</strong><span>a month, the median fee people pay on their own</span></div>
                <div><strong>3 in 10</strong><span>adults have no usual place to go for care</span></div>
              </div>
            </a>
          </div>
          <p class="hc-next">
            Also here: <a routerLink="/oregon-universal-health-plan/opinion">two things I would
            change in Oregon's proposal</a>.
          </p>
        </div>
      </section>

      <section class="section pt-0" id="fit">
        <div class="container">
          <div class="hc-wide">
            <h2 class="h-section">How these fit together</h2>
            <p class="hc-intro">These are separate ideas, not one package.</p>
            <ul class="hc-points hc-hero-points">
              <li><strong>The ten changes</strong> fix the insurance most people have now, job-based coverage included.</li>
              <li><strong>Medicare Step-Up</strong> is public coverage you could choose instead. The public option page covers what any choice like that has to settle.</li>
              <li><strong>Direct primary care</strong> works alongside coverage: members pay their doctor directly, and insurance covers the rest. I would start it in Medicare Step-Up or a public option.</li>
              <li><strong>The records changes</strong> apply whoever pays.</li>
              <li><strong>Oregon's proposal</strong> is a separate route, for one state: public coverage for everyone, paid for with taxes.</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="section pt-0" id="help">
        <div class="container">
          <div class="brand-card glow glow-left hc-help hc-wide">
            <h2 class="h-section">Help me get this right</h2>
            <p>
              I am one person with a point of view and a lot of sources. If you run a
              practice, a hospital, an insurer or a public program, or you write the laws,
              you know things I do not. Tell me what is wrong and what is missing.
            </p>
            <p>
              And if one of these ideas is close to something you are working on, I would
              like to help.
            </p>
            <div class="hc-help-actions">
              <a [routerLink]="['/']" fragment="contact" class="btn btn-primary">Send me a note</a>
              <a
                href="https://github.com/Malcom-IO/malcom.io/issues/new?template=correction.yml"
                class="btn btn-primary"
                >Open a GitHub issue</a
              >
            </div>
            <p class="hc-help-alt">
              The note reaches me privately. GitHub issues are public, and so are the fixes.
            </p>
          </div>
        </div>
      </section>
    </app-quillquest-shell>
  `,
})
export class HealthCareComponent {}
