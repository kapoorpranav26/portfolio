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

    <section class="wrap block" id="skills">
      <h2>Skills & tools</h2>
      @for (category of categories; track category.title) {
        <div class="skill"><h3>{{category.title}}</h3><p>{{category.skills.join('  /  ')}}</p></div>
      }
    </section>
  `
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
