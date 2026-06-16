import { Component, OnInit, OnDestroy, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <section class="hero-section" id="hero">
      <!-- Background Shapes -->
      <div class="hero-bg-shapes">
        <div class="shape shape-1"></div>
        <div class="shape shape-2"></div>
        <div class="shape shape-3"></div>
      </div>

      <div class="container-narrow text-center position-relative" style="z-index: 1;">
        <div class="hero-badge" data-aos="fade-down" data-aos-delay="100">
          <span class="status-dot"></span>
          Open to opportunities
        </div>

        <h1 class="hero-title" data-aos="fade-up" data-aos-delay="200">
          Hi, I'm <span class="text-accent">Pranav Kapoor</span>
        </h1>

        <h2 class="hero-subtitle" data-aos="fade-up" data-aos-delay="300">
          {{ currentRole }}<span class="typing-cursor"></span>
        </h2>

        <p class="hero-description" data-aos="fade-up" data-aos-delay="400">
          Full-Stack Developer with a passion for building scalable web applications.
          I specialize in <strong>Angular</strong>, <strong>Node.js</strong>, and
          <strong>cloud-native architectures</strong> — turning complex problems into
          elegant, production-ready solutions.
        </p>

        <div class="d-flex gap-3 justify-content-center flex-wrap hero-buttons" data-aos="fade-up" data-aos-delay="500">
          <a href="#projects" class="btn-accent">
            <i class="bi bi-code-slash"></i> View Projects
          </a>
          <a href="https://github.com/kapoorpranav26" target="_blank" class="btn-ghost">
            <i class="bi bi-github"></i> GitHub
          </a>
          <a href="https://gitlab.com/kapoorpranav26" target="_blank" class="btn-ghost">
            <i class="bi bi-gitlab"></i> GitLab
          </a>
          <a href="https://www.linkedin.com/in/pranav-kapoor-332242266/" target="_blank" class="btn-ghost">
            <i class="bi bi-linkedin"></i> LinkedIn
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class HeroComponent implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);

  roles = [
    'Full-Stack Developer',
    'Angular & React Engineer',
    'Next.js Developer',
    'Node.js Developer',
    'DevOps Enthusiast',
  ];
  currentRole = '';
  private roleIndex = 0;
  private charIndex = 0;
  private isDeleting = false;
  private intervalId: any;

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.startTyping();
    } else {
      this.currentRole = this.roles[0];
    }
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  private startTyping() {
    this.intervalId = setInterval(() => {
      const fullText = this.roles[this.roleIndex];

      if (!this.isDeleting) {
        this.currentRole = fullText.substring(0, this.charIndex + 1);
        this.charIndex++;

        if (this.charIndex === fullText.length) {
          this.isDeleting = true;
          // Pause at end of word
          clearInterval(this.intervalId);
          setTimeout(() => this.startTyping(), 2000);
          return;
        }
      } else {
        this.currentRole = fullText.substring(0, this.charIndex - 1);
        this.charIndex--;

        if (this.charIndex === 0) {
          this.isDeleting = false;
          this.roleIndex = (this.roleIndex + 1) % this.roles.length;
        }
      }
    }, this.isDeleting ? 40 : 80);
  }
}
