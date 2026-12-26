import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  template: `

    <section id="contact">
      <div class="wrap">
        <h2>Get in touch<span>.</span></h2>
        <a href="mailto:pranav85kapoor@gmail.com">pranav85kapoor&#64;gmail.com ↗</a>
      </div>
    </section>
  `
})
export class ContactComponent {}