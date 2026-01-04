import { Injectable, signal, effect, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private platformId = inject(PLATFORM_ID);
  
  // Signal state
  darkMode = signal<boolean>(false);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const isDark = localStorage.getItem('theme') === 'dark' || 
        (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
      
      this.darkMode.set(isDark);
      this.updateTheme(isDark);
    }

    effect(() => {
      const isDark = this.darkMode();
      if (isPlatformBrowser(this.platformId)) {
        this.updateTheme(isDark);
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
      }
    });
  }

  toggle() {
    this.darkMode.update(val => !val);
  }

  private updateTheme(isDark: boolean) {
    // Bootstrap 5.3 specific attribute
    document.documentElement.setAttribute('data-bs-theme', isDark ? 'dark' : 'light');
  }
}