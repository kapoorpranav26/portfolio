import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ThemeService } from './services/theme.service';
import { HeroComponent } from './components/hero/hero';
import { ProjectsComponent } from './components/projects/projects';
import { SkillsComponent } from './components/skills/skills';
import { ContactComponent } from './components/contact/contact';
import { FooterComponent } from './components/footer/footer';
import AOS from 'aos';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HeroComponent, ProjectsComponent, SkillsComponent, ContactComponent, FooterComponent],
  template: `
    <nav class="navbar navbar-expand-lg fixed-top navbar-glass"
         data-aos="fade-down" data-aos-duration="800">
      <div class="container-narrow d-flex align-items-center justify-content-between py-2">
        <a class="navbar-brand mb-0" href="#">
          pranav<span class="text-accent">.</span>dev
        </a>

        <div class="d-none d-md-flex align-items-center gap-1">
          <a href="#projects" class="nav-link">Projects</a>
          <a href="#skills" class="nav-link">Skills</a>
          <a href="#contact" class="nav-link">Contact</a>
        </div>

        <div class="d-flex align-items-center gap-2">
          <button (click)="themeService.toggle()" class="nav-toggle-btn text-reset" aria-label="Toggle theme">
            @if(themeService.darkMode()) {
              <i class="bi bi-sun-fill text-warning fs-5"></i>
            } @else {
              <i class="bi bi-moon-stars-fill fs-5"></i>
            }
          </button>

          <button class="nav-toggle-btn text-reset d-md-none" (click)="mobileMenuOpen = !mobileMenuOpen" aria-label="Toggle menu">
            <i class="bi" [class.bi-list]="!mobileMenuOpen" [class.bi-x-lg]="mobileMenuOpen" style="font-size: 1.4rem;"></i>
          </button>
        </div>
      </div>
    </nav>

    <!-- Mobile Menu Overlay -->
    <div class="nav-links-collapse d-md-none" [class.show]="mobileMenuOpen" (click)="mobileMenuOpen = false">
      <a href="#projects" class="nav-link">Projects</a>
      <a href="#skills" class="nav-link">Skills</a>
      <a href="#contact" class="nav-link">Contact</a>
    </div>

    <main>
      <app-hero />
      <app-projects />
      <app-skills />
      <app-contact />
    </main>

    <app-footer />
  `,
  styles: [`
    .nav-links-collapse {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(var(--bs-body-bg-rgb), 0.95);
      backdrop-filter: blur(20px);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1.5rem;
      z-index: 1040;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease;
    }
    .nav-links-collapse.show {
      opacity: 1;
      pointer-events: all;
    }
    .nav-links-collapse .nav-link {
      font-size: 1.5rem;
      font-weight: 600;
    }
  `]
})
export class AppComponent implements OnInit {
  themeService = inject(ThemeService);
  platformId = inject(PLATFORM_ID);
  mobileMenuOpen = false;

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      AOS.init({
        duration: 700,
        once: true,
        offset: 50,
        easing: 'ease-out-cubic'
      });
    }
  }
}