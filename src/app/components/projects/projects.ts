import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-5 bg-body-tertiary" id="projects">
      <div class="container py-5">
        <div class="row mb-5" data-aos="fade-up">
          <div class="col-lg-8 mx-auto text-center">
            <h2 class="display-6 fw-bold mb-3">Selected Works</h2>
            <p class="text-body-secondary">A selection of projects that display my skills.</p>
          </div>
        </div>

        <div class="row g-4">
          @for (project of projects; track project.id; let i = $index) {
          <div class="col-md-6 col-lg-4" data-aos="fade-up" [attr.data-aos-delay]="i * 100">
            <div class="card h-100 border-0 shadow-sm project-card">
              <div
                class="card-img-top bg-secondary-subtle d-flex align-items-center justify-content-center"
                style="height: 220px;"
              >
                <i class="bi bi-window-sidebar text-secondary fs-1"></i>
              </div>

              <div class="card-body p-4">
                <div class="d-flex justify-content-between align-items-center mb-3">
                  <h5 class="card-title fw-bold mb-0">{{ project.title }}</h5>
                  <span class="badge bg-body-secondary text-body-emphasis border">
                    {{ project.tech }}
                  </span>
                </div>
                <p class="card-text text-body-secondary mb-4">{{ project.desc }}</p>
                <a href="#" class="btn btn-sm btn-outline-primary stretched-link"
                  >View Case Study</a
                >
              </div>
            </div>
          </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class ProjectsComponent {
  projects = [
    { id: 1, title: 'Inventory Management System', tech: 'MEAN', desc: 'Description from GitHub...' },
  ];
}
