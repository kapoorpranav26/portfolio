import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SkillCategory {
  title: string;
  icon: string;
  skills: string[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="skills-section" id="skills">
      <div class="container-narrow">
        <div class="text-center mb-5" data-aos="fade-up">
          <span class="section-label">Expertise</span>
          <h2 class="section-title">Skills & Technologies</h2>
          <p class="section-description mx-auto">
            The tools and technologies I use to build scalable, production-ready applications.
          </p>
        </div>

        <div class="row g-4">
          @for (category of categories; track category.title; let i = $index) {
            <div class="col-md-6" data-aos="fade-up" [attr.data-aos-delay]="i * 100">
              <div class="skill-category">
                <h3 class="skill-category-title">
                  <i class="bi" [class]="category.icon" style="margin-right: 0.4rem;"></i>
                  {{ category.title }}
                </h3>
                <div>
                  @for (skill of category.skills; track skill) {
                    <span class="skill-item">{{ skill }}</span>
                  }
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
export class SkillsComponent {
  categories: SkillCategory[] = [
    {
      title: 'Frontend',
      icon: 'bi-window-stack',
      skills: ['Angular', 'React', 'Next.js', 'TypeScript', 'RxJS', 'HTML5', 'SCSS / CSS3', 'Bootstrap', 'Chart.js']
    },
    {
      title: 'Backend',
      icon: 'bi-server',
      skills: ['Node.js', 'Express.js', 'Socket.io', 'REST APIs', 'JWT Auth', 'MongoDB', 'Gemini AI']
    },
    {
      title: 'DevOps & Tools',
      icon: 'bi-gear-wide-connected',
      skills: ['Docker', 'Docker Compose', 'Git', 'GitHub Actions', 'Linux', 'Nginx']
    },
    {
      title: 'Concepts',
      icon: 'bi-lightbulb',
      skills: ['Microservices', 'WebSockets', 'PWA', 'Responsive Design', 'Agile / Scrum', 'CI/CD']
    }
  ];
}
