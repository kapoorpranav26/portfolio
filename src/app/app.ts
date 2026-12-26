import { Component, inject, afterNextRender, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from './services/theme.service';
import { HeroComponent } from './components/hero/hero';
import { ProjectsComponent } from './components/projects/projects';
import { SkillsComponent } from './components/skills/skills';
import { ContactComponent } from './components/contact/contact';
import { FooterComponent } from './components/footer/footer';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HeroComponent, ProjectsComponent, SkillsComponent, ContactComponent, FooterComponent],
  template: `

    <header id="top">
      <nav class="wrap" aria-label="Main">
        <a class="brand" href="#top"><span>✳</span> PK</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
        <button class="round" aria-label="Toggle dark mode" [attr.aria-pressed]="theme.darkMode()" (click)="theme.toggle()">
          <i class="bi" [class.bi-sun]="theme.darkMode()" [class.bi-moon]="!theme.darkMode()"></i>
        </button>
      </nav>
    </header>
    <main>
      <app-hero />
      <app-projects />
      <app-skills />
      <app-contact />
    </main>
    <app-footer />
  `
})
export class AppComponent {
  theme = inject(ThemeService);

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (!('IntersectionObserver' in window)) return;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)');
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          observer.unobserve(el);
          if (reduced.matches || el.matches(':focus-within')) continue;
          el.animate([
            { opacity: 0, transform: 'translateY(22px)' },
            { opacity: 1, transform: 'translateY(0)' }
          ], { duration: 600, easing: 'cubic-bezier(.2,.75,.25,1)' });
        }
      }, { rootMargin: '0px 0px -4% 0px' });
      document.querySelectorAll('.block h2, .project, .skill, #contact .wrap')
        .forEach(el => observer.observe(el));
      destroy.onDestroy(() => observer.disconnect());
    });
  }
}
