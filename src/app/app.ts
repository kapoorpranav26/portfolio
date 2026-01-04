import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ThemeService } from './services/theme.service';
import { HeroComponent } from './components/hero/hero';
import { ProjectsComponent } from './components/projects/projects';
import { ContactComponent } from './components/contact/contact';
import { FooterComponent } from './components/footer/footer'; // Don't forget to import Footer!
import AOS from 'aos';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HeroComponent, ProjectsComponent, ContactComponent, FooterComponent], 
  template: `
    <nav class="navbar navbar-expand-lg fixed-top border-bottom backdrop-blur" 
         data-aos="fade-down" data-aos-duration="1000">
      <div class="container">
        <a class="navbar-brand fw-bold" href="#">
          PRANAV<span class="text-primary">.</span>DEV
        </a>
        
        <div class="d-flex align-items-center">
          <button (click)="themeService.toggle()" class="btn btn-link nav-icon text-reset">
             @if(themeService.darkMode()) {
              <i class="bi bi-sun-fill text-warning fs-5"></i>
            } @else {
              <i class="bi bi-moon-stars-fill text-secondary fs-5"></i>
            }
          </button>
        </div>
      </div>
    </nav>

    <main>
      <app-hero />
      <app-projects />
      <app-contact />
    </main>
    
    <app-footer />
  `,
  styles: [`
    .backdrop-blur {
      background-color: rgba(var(--bs-body-bg-rgb), 0.85);
      backdrop-filter: blur(12px);
      z-index: 1030;
    }
  `]
})
export class AppComponent implements OnInit {
  themeService = inject(ThemeService);
  platformId = inject(PLATFORM_ID);

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      AOS.init({
        duration: 800,
        once: true,
        offset: 50,
        easing: 'ease-out-cubic'
      });
    }
  }
}