import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `

    <section class="wrap hero" id="hero">
      <div>
        <div class="meta status">Open to opportunities</div>
        <h1>Pranav<br>Kapoor<span>.</span></h1>
        <p><strong>Full-stack developer</strong> based in Amritsar, India.<br>
          I build web apps with Angular, Node.js and MongoDB.</p>
        <div class="actions">
          <a class="primary" href="#projects">View projects <i class="bi bi-arrow-down"></i></a>
          <a href="https://github.com/kapoorpranav26" aria-label="GitHub"><i class="bi bi-github"></i></a>
          <a href="https://www.linkedin.com/in/pranav-kapoor-332242266/" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>
        </div>
      </div>
      <aside class="monitor" aria-label="Log Stream interactive demo">
        <div class="strip">
          <strong><i class="bi bi-activity"></i> Log Stream</strong>
          <span class="meta">Simulated data</span>
        </div>
        <div class="console">
          <div class="strip">
            <span>Response time</span>
            <button class="run" (click)="toggleFailure()">
              <i class="bi" [class.bi-arrow-clockwise]="failed" [class.bi-lightning]="!failed"></i>
              {{ failed ? 'Retry request' : 'Simulate timeout' }}
            </button>
          </div>
          <div class="chart" role="group" aria-label="Select a request to inspect">
            @for (request of requests; track $index; let i = $index) {
              <button [attr.aria-pressed]="selected === i" (click)="selected = i"
                [attr.aria-label]="'Request ' + (i+1) + ', ' + request.route + ', ' + request.ms + ' milliseconds'"
                [class.error]="request.status === 504">
                <span [style.height.%]="100 * request.ms / ceiling"></span>
              </button>
            }
          </div>
          <div class="strip hint"><span>Pick a bar to inspect</span><span>Max {{ceiling}} ms</span></div>
          <div class="trace" aria-live="polite" aria-atomic="true">
            <div class="strip"><code>#{{selected + 1}} {{current.route}}</code><b>{{current.ms}} ms</b></div>
            <div [class.warning]="current.status === 504">
              {{current.status}} · {{current.note}}
            </div>
          </div>
        </div>
        <div class="strip source">
          <span>Angular · Node.js · Socket.io</span>
          <a href="https://gitlab.com/kapoorpranav26/log-stream" target="_blank" rel="noopener">GitLab ↗</a>
        </div>
      </aside>
    </section>
  `
})
export class HeroComponent {
  private readonly routes = ['GET /api/logs', 'GET /api/alerts', 'GET /api/traffic'];
  requests = [64, 105, 82, 149, 91, 54, 78, 112, 190, 128, 86, 68].map((ms, i) => ({
    route: this.routes[i % this.routes.length], ms, status: 200,
    note: ['Log entries loaded', 'Alerts loaded', 'Traffic summary loaded'][i % 3]
  }));
  selected = 8;
  failed = false;

  get current() { return this.requests[this.selected]; }
  get ceiling() { return this.failed ? 1000 : 200; }

  toggleFailure() {
    this.failed = !this.failed;
    this.selected = this.requests.length - 1;
    this.requests[this.selected] = {
      route: 'GET /api/traffic',
      ms: this.failed ? 1000 : 96,
      status: this.failed ? 504 : 200,
      note: this.failed ? 'Gateway timeout · No response in 1s' : 'Retry succeeded · Traffic summary loaded'
    };
  }
}
