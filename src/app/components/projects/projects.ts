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

    <section class="wrap block" id="projects">
      <h2>Selected projects<sup>04</sup></h2>
      <div class="grid">
        @for (project of projects; track project.id) {
          <a class="project" [href]="project.url" target="_blank" rel="noopener">
            <div class="print" aria-hidden="true">
              <svg viewBox="0 0 500 250">
                @for (n of lines; track n) {
                  @switch(project.id) {
                    @case(1) { <rect [attr.x]="90+n*7" [attr.y]="110-n*4" width="156" height="96" rx="13" transform="rotate(-12 250 125)"/> }
                    @case(2) { <path [attr.d]="'M0 '+(160+n*3)+' Q120 '+(-100+n*8)+' 240 '+(125+n*3)+' T500 '+(10+n*4)"/> }
                    @case(3) { <path d="M100 65L250 10L400 65L250 120Z" [attr.transform]="'translate(0 '+n*5+')'"/> }
                    @case(4) { <circle [attr.cx]="250+55*sin(n/4)" cy="125" [attr.r]="95-n*2"/> }
                  }
                }
              </svg>
              <span class="meta">0{{project.id}}</span>
            </div>
            <h3>{{project.title}} <i class="bi bi-arrow-up-right"></i></h3>
            <p>{{project.description}}</p>
            <div class="tools">{{project.techStack.join(' · ')}}</div>
            <b>View on {{project.platform || 'GitHub'}} ↗</b>
          </a>
        }
      </div>
    </section>
  `
})
export class ProjectsComponent {
  lines = Array.from({length: 25}, (_, i) => i);
  sin = Math.sin;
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
