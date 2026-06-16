import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  icon: string;
  url: string;
  platform?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-5" id="projects" style="padding: var(--section-py) 0;">
      <div class="container-narrow">
        <div class="text-center mb-5" data-aos="fade-up">
          <span class="section-label">Portfolio</span>
          <h2 class="section-title">Selected Projects</h2>
          <p class="section-description mx-auto">
            Real-world applications I've designed and built — from full-stack fintech platforms to real-time streaming dashboards.
          </p>
        </div>

        <div class="row g-4">
          @for (project of projects; track project.id; let i = $index) {
            <div class="col-md-6 col-lg-4" data-aos="fade-up" [attr.data-aos-delay]="i * 120">
              <div class="project-card">
                <div class="project-card-image">
                  <i class="bi project-icon" [class]="project.icon"></i>
                </div>
                <div class="project-card-body">
                  <h3 class="project-card-title">{{ project.title }}</h3>
                  <p class="project-card-desc">{{ project.description }}</p>
                  <div class="tech-badges">
                    @for (tech of project.techStack; track tech) {
                      <span class="tech-badge">{{ tech }}</span>
                    }
                  </div>
                  <a [href]="project.url" target="_blank" class="project-link">
                    View on {{ project.platform || 'GitHub' }} <i class="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>
            </div>
          }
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
export class ProjectsComponent {
  projects: Project[] = [
    {
      id: 1,
      title: 'Fintech Application',
      description: 'A full-stack Progressive Web App for financial management. Features real-time data visualization with Chart.js, QR code scanning for instant payments, and offline-first architecture with Angular Service Workers.',
      techStack: ['Angular', 'Chart.js', 'PWA', 'QR Scanner', 'RxJS'],
      icon: 'bi-bank',
      url: 'https://github.com/kapoorpranav26/fintech-app'
    },
    {
      id: 2,
      title: 'Log Stream Dashboard',
      description: 'A Kibana-inspired real-time log analysis platform. Streams server logs via WebSockets with traffic heatmaps, keyword tag clouds, geolocation maps, and an alert system for critical errors. Fully Dockerized.',
      techStack: ['Angular', 'Node.js', 'MongoDB', 'Socket.io', 'Docker'],
      icon: 'bi-activity',
      url: 'https://gitlab.com/kapoorpranav26/log-stream',
      platform: 'GitLab'
    },
    {
      id: 3,
      title: 'Fintech Backend API',
      description: 'Scalable RESTful API powering the fintech platform. Built with Node.js and Express, featuring JWT authentication, transaction processing, and integration with the Angular frontend.',
      techStack: ['Node.js', 'Express', 'REST API', 'JWT'],
      icon: 'bi-hdd-rack',
      url: 'https://gitlab.com/kapoorpranav26/fintech-backend',
      platform: 'GitLab'
    },
    {
      id: 4,
      title: 'Moodify',
      description: 'An AI-driven Spotify companion app that automatically organizes your music library and generates hyper-personalized playlists based on your exact mood.',
      techStack: ['Next.js', 'React', 'Gemini AI', 'Spotify API'],
      icon: 'bi-spotify',
      url: 'https://github.com/kapoorpranav26/moodify'
    }
  ];
}
