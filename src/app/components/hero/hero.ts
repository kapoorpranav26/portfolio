import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <section
      class="vh-100 d-flex flex-column justify-content-center align-items-center text-center px-3"
    >
      <div class="container">
        <span
          class="badge rounded-pill bg-primary-subtle text-primary border border-primary-subtle mb-3 px-4 py-2"
          data-aos="fade-down"
          data-aos-delay="100"
        >
          PRANAV KAPOOR
        </span>

        <h1 class="display-3 fw-bold mb-4" data-aos="fade-up" data-aos-delay="200">
          Building <span class="text-primary">Scalable Solutions</span>
        </h1>

        <p
          class="lead text-body-secondary mb-5 mx-auto"
          style="max-width: 700px;"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          I am a passionate Developer crafting high-performance digital experiences. Specializing in
          modern web technologies and architectural design.
        </p>

        <div class="d-flex gap-3 justify-content-center" data-aos="zoom-in" data-aos-delay="400">
          <button class="btn btn-primary btn-lg px-5 rounded-3 fw-medium shadow-sm hover-lift">
            <a href="#projects" style="color:white">View Projects </a>
          </button>

          <a
            href="https://www.linkedin.com/in/pranav-kapoor-332242266/"
            target="_blank"
            class="btn btn-outline-secondary btn-lg px-5 rounded-3 fw-medium bg-body hover-lift d-flex align-items-center gap-2"
          >
            <i class="bi bi-linkedin"></i> LinkedIn
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .hover-lift {
        transition: transform 0.2s;
      }
      .hover-lift:hover {
        transform: translateY(-3px);
      }
    `,
  ],
})
export class HeroComponent {}
