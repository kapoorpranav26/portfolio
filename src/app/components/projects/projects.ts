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
                } @else if (project.id === 2) {
                  <g fill="none" stroke="#438fc3" stroke-width="1.3" stroke-linejoin="round">
                    @for (n of traces; track n) {
                      <path [attr.d]="'M-5 '+(54+n*12)+' H'+(70+n*5)+' l40 40 H250 V'+(20+n*12)+' H'+(365+n*5)+' l36 36 H505'"/>
                    }
                  </g>
                  <g transform="translate(180 55)" stroke="none">
                    <rect width="140" height="140" rx="35" fill="#1664d9"/>
                    <path d="M32 48 56 70 32 92 M70 92H107" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="105" cy="43" r="8" fill="#a2ffcc"/>
                  </g>
                } @else {
                  <g stroke="#278951" stroke-width="3" stroke-linecap="round">
                    @for (h of waveform; track $index) {
                      <path [attr.d]="'M'+($index*7+5)+' '+(125-h)+'v'+(2*h)"/>
                    }
                  </g>
                  <image href="/moodify.svg" x="180" y="55" width="140" height="140"/>
                }
              </svg>
              <span class="meta">0{{project.id}}</span>
            </div>
            <h3>{{project.title}} <i class="bi bi-arrow-up-right"></i></h3>
            <p>{{project.description}}</p>
            <div class="tools">{{project.techStack.join(' · ')}}</div>
            <b>{{project.platform ? 'View on ' + project.platform : 'Open ' + project.title}} ↗</b>
          </a>
        }
      </div>
    </section>
  `
})
export class ProjectsComponent {
  lines = Array.from({length: 25}, (_, i) => i);
  traces = this.lines.slice(0, 13);
  waveform = Array.from({length: 71}, (_, i) =>
    Math.round(5 + (32 + 22 * Math.sin(i * .33) + 12 * Math.cos(i * .54)) * (.65 + .35 * Math.cos(i * 2.4)))
  );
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
      url: 'https://moodify-kapoorpranav26s-projects.vercel.app/'
    }
  ];
}
