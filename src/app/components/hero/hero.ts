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
      <figure>
        <svg viewBox="-225 -210 450 420" aria-hidden="true">
          @for (ring of rings; track $index) {
            <ellipse [style.transform]="ring" rx="88" [attr.ry]="shape === 1 ? 42 : 66"/>
          }
        </svg>
        <figcaption>
          <span class="meta" aria-live="polite">Fig. 0{{shape+1}} &nbsp; / &nbsp; {{names[shape]}}</span>
          <button class="round" aria-label="Previous artwork" (click)="change(-1)"><i class="bi bi-arrow-left"></i></button>
          <button class="round" aria-label="Next artwork" (click)="change(1)"><i class="bi bi-arrow-right"></i></button>
        </figcaption>
      </figure>
    </section>
  `
})
export class HeroComponent {
  names = ['Trefoil', 'Orbit', 'Ripple'];
  shape = 0;
  rings = this.draw();

  change(step: number) {
    this.shape = (this.shape + step + this.names.length) % this.names.length;
    this.rings = this.draw();
  }

  // Project a sequence of tilted cross sections along each curve.
  private draw() {
    const {sin, cos, PI} = Math;
    return Array.from({length: 144}, (_, i) => {
      const t = i * PI / 72;
      const r = 104 + 26 * cos(5*t);
      const [x, y, angle] = [
        [48*(sin(t)+2*sin(2*t)), 48*(cos(t)-2*cos(2*t)), 360*i/144],
        [121*cos(t), 102*sin(t), 540*i/144],
        [r*cos(t), r*sin(t), 720*i/144]
      ][this.shape];
      return 'rotate(-22deg) translate(' + x.toFixed(2) + 'px, ' + y.toFixed(2) + 'px) rotate(' + angle + 'deg)';
    });
  }
}
