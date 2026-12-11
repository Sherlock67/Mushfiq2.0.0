import { DOCUMENT } from '@angular/common';
import { Component, afterNextRender, inject } from '@angular/core';

/** if the fade-out transition never reports back, reveal the page anyway */
const FALLBACK_MS = 2500;

/**
 * Full-screen loader. When the page has loaded it fades out (the CSS keys off `.ss-loaded` on
 * <html>), and once it is gone `.ss-show` on <body> plays the page's entrance animations.
 */
@Component({
  selector: 'app-preloader',
  templateUrl: './preloader.html',
})
export class Preloader {
  private readonly doc = inject(DOCUMENT);

  constructor() {
    afterNextRender(() => {
      const win = this.doc.defaultView;
      if (!win) return;
      if (this.doc.readyState === 'complete') this.finish();
      else win.addEventListener('load', () => this.finish(), { once: true });
    });
  }

  private finish(): void {
    const preloader = this.doc.getElementById('preloader');
    let revealed = false;

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      this.doc.body.classList.add('ss-show');
      if (preloader) preloader.style.display = 'none';
    };

    preloader?.addEventListener('transitionend', (e) => {
      if ((e.target as HTMLElement).matches('#preloader')) reveal();
    });
    setTimeout(reveal, FALLBACK_MS);

    this.doc.documentElement.classList.add('ss-loaded');
  }
}
