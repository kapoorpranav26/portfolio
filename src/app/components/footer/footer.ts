import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="site-footer">
      <div class="container-narrow d-flex flex-column flex-sm-row align-items-center justify-content-between gap-2">
        <p class="footer-text">
          &copy; {{ year }} Pranav Kapoor
        </p>
        <div class="d-flex align-items-center gap-3">
          <a href="https://www.linkedin.com/in/pranav-kapoor-332242266/" target="_blank" class="footer-link" title="LinkedIn">
            <i class="bi bi-linkedin"></i>
          </a>
          <a href="https://github.com/kapoorpranav26" target="_blank" class="footer-link" title="GitHub">
            <i class="bi bi-github"></i>
          </a>
          <a href="mailto:pranav85kapoor@gmail.com" class="footer-link" title="Email">
            <i class="bi bi-envelope-at-fill"></i>
          </a>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class FooterComponent {
  year = new Date().getFullYear();
}