import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  template: `
  <section class="py-5 border-top">
    <div class="container py-5 text-center">
      <h2 class="fw-bold mb-4" data-aos="fade-down">Let's work together</h2>
      
      <a href="mailto:pranav85kapoor@gmail.com" 
         class="display-6 fw-bold text-decoration-none text-primary"
         data-aos="zoom-in" data-aos-delay="200">
        pranav85kapoor&#64;gmail.com
      </a>
    </div>
  </section>
`
})
export class ContactComponent {}