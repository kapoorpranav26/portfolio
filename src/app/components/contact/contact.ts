import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  template: `
  <section class="py-5 border-top">
    <div class="container py-5 text-center">
      <h2 class="fw-bold mb-4" data-aos="fade-down">Let's work together</h2>
      
      <a href="mailto:hello@example.com" 
         class="display-6 fw-bold text-decoration-none text-primary"
         data-aos="zoom-in" data-aos-delay="200">
        hello&#64;example.com
      </a>
      
      <div class="mt-5 d-flex justify-content-center gap-4" 
           data-aos="fade-up" data-aos-delay="400">
        <a href="#" class="text-body fs-4"><i class="bi bi-linkedin"></i></a>
        <a href="#" class="text-body fs-4"><i class="bi bi-github"></i></a>
        <a href="#" class="text-body fs-4"><i class="bi bi-twitter-x"></i></a>
      </div>
    </div>
  </section>
`
})
export class ContactComponent {}