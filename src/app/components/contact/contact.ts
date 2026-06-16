import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  template: `
    <section class="contact-section" id="contact">
      <div class="container-narrow">
        <div class="contact-card" data-aos="fade-up">
          <span class="section-label" style="justify-content: center;">Get in Touch</span>
          <h2 class="contact-title">Let's Build Something Together</h2>
          <p class="contact-subtitle">
            I'm currently open to new opportunities. Whether you have a project in mind
            or just want to connect — I'd love to hear from you.
          </p>

          <div class="mb-4">
            <a href="mailto:pranav85kapoor@gmail.com" class="contact-email">
              <i class="bi bi-envelope-fill"></i>
              pranav85kapoor&#64;gmail.com
            </a>
          </div>

          <div class="social-links">
            <a href="https://www.linkedin.com/in/pranav-kapoor-332242266/"
               target="_blank" class="social-link" title="LinkedIn">
              <i class="bi bi-linkedin"></i>
            </a>
            <a href="https://github.com/kapoorpranav26"
               target="_blank" class="social-link" title="GitHub">
              <i class="bi bi-github"></i>
            </a>
            <a href="https://gitlab.com/kapoorpranav26"
               target="_blank" class="social-link" title="GitLab">
              <i class="bi bi-gitlab"></i>
            </a>
            <a href="mailto:pranav85kapoor@gmail.com"
               class="social-link" title="Email">
              <i class="bi bi-envelope-at-fill"></i>
            </a>
          </div>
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
export class ContactComponent {}