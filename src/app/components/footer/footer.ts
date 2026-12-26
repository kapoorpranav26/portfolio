import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `

    <footer class="wrap">
      <small>© {{year}} Pranav Kapoor</small>
      <a href="https://github.com/kapoorpranav26">GitHub</a>
      <a href="https://gitlab.com/kapoorpranav26">GitLab</a>
      <a href="https://www.linkedin.com/in/pranav-kapoor-332242266/">LinkedIn</a>
      <a href="#top" aria-label="Back to top">↑</a>
    </footer>
  `
})
export class FooterComponent {
  year = new Date().getFullYear();
}