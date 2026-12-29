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
      <h2>Selected projects<sup>0{{projects.length}}</sup></h2>
      <div class="grid">
        @for (project of projects; track project.id) {
          <a class="project" [href]="project.url" target="_blank" rel="noopener">
            <div class="print" aria-hidden="true">
              <svg viewBox="0 0 500 250">
                @if (project.id === 1) {
                  @for (n of lines; track n) {
                    <path [attr.d]="'M-5 '+(60+n*7)+' C130 '+(190+n*6)+' 300 '+(-95+n*9)+' 510 '+(80+n*7)" fill="none" stroke="#539482" stroke-width="1"/>
                  }
                  <g transform="translate(180 55) scale(2.92)" stroke="none">
                    <rect width="48" height="48" rx="12" fill="#175840"/>
                    <path d="M6 10h11l10 26H16zm16 0h10l-5 13zm13 0h8L31 38l-4-10z" fill="#e6f49a"/>
                  </g>
                } @else {
                @for (n of lines; track n) {
                  @switch(project.id) {
                    @case(2) { <path [attr.d]="'M0 '+(160+n*3)+' Q120 '+(-100+n*8)+' 240 '+(125+n*3)+' T500 '+(10+n*4)"/> }
                    @case(3) { <circle [attr.cx]="250+55*sin(n/4)" cy="125" [attr.r]="95-n*2"/> }
                  }
                }
                }
              </svg>
              <span class="meta">0{{project.id}}</span>
            </div>
            <h3>{{project.title}} <i class="bi bi-arrow-up-right"></i></h3>
            <p>{{project.description}}</p>
            <div class="tools">{{project.techStack.join(' · ')}}</div>
            <b>{{project.id === 1 ? 'Open Vaulta' : 'View on ' + (project.platform || 'GitHub')}} ↗</b>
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
      title: 'Vaulta',
      description: 'How much can I spend before payday? I built Vaulta to answer that from a bank statement. It reads PDFs, spreadsheets and scans in the browser, flags duplicates and estimates a daily budget after bills and savings. The API supports passkey sign-in.',
      techStack: ['Angular', 'Node.js', 'Express', 'PostgreSQL', 'Sequelize'],
      icon: 'bi-bank',
      url: 'https://vaulta-in.vercel.app/'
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
      title: 'Moodify',
      description: 'An AI-driven Spotify companion app that automatically organizes your music library and generates hyper-personalized playlists based on your exact mood.',
      techStack: ['Next.js', 'React', 'Gemini AI', 'Spotify API'],
      icon: 'bi-spotify',
      url: 'https://github.com/kapoorpranav26/moodify'
    }
  ];
}
