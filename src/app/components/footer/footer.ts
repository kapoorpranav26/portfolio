import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="py-5 border-top text-center bg-body-tertiary">
      <div class="container">
        <h2 class="h4 fw-bold mb-4">Connect with Pranav</h2>
        
        <div class="d-flex justify-content-center gap-4 mb-4">
          <a href="https://www.linkedin.com/in/pranav-kapoor-332242266/" target="_blank" class="text-body fs-3 hover-primary">
            <i class="bi bi-linkedin"></i>
          </a>
          
          <a href="https://github.com/kapoorpranav26" class="text-body fs-3 hover-primary"><i class="bi bi-github"></i></a>
          <a href="mailto:pranav85kapoor@gmail.com" class="text-body fs-3 hover-primary"><i class="bi bi-envelope-at"></i></a>
        </div>
        
        <p class="text-body-secondary small mb-0">
          &copy; {{ year }} Pranav Kapoor. All rights reserved.
        </p>
      </div>
    </footer>
  `,
  styles: [`
    .hover-primary:hover { color: var(--bs-primary) !important; transition: color 0.3s; }
  `]
})
export class FooterComponent {
  year = new Date().getFullYear();
}