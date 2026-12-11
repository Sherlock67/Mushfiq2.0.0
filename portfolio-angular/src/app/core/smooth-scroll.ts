import { DOCUMENT } from '@angular/common';
import { Directive, inject } from '@angular/core';

/** clear the sticky header (72px tall) when jumping to a section */
const TOLERANCE = 90;
const DURATION = 1200;

const easeInOutCubic = (t: number, b: number, c: number, d: number): number => {
  t /= d / 2;
  if (t < 1) return (c / 2) * t * t * t + b;
  t -= 2;
  return (c / 2) * (t * t * t + 2) + b;
};

/** Animated scroll for in-page links: <a class="smoothscroll" href="#about">. */
@Directive({
  selector: 'a.smoothscroll',
  host: { '(click)': 'onClick($event)' },
})
export class SmoothScroll {
  private readonly doc = inject(DOCUMENT);
  private frame = 0;

  protected onClick(event: Event): void {
    const href = (event.currentTarget as HTMLAnchorElement).getAttribute('href');
    if (!href || href.length < 2 || !href.startsWith('#')) return;

    const target = this.doc.getElementById(href.slice(1));
    const win = this.doc.defaultView;
    if (!target || !win) return;

    event.preventDefault();

    const from = win.scrollY;
    const to = Math.max(0, Math.round(target.getBoundingClientRect().top + from - TOLERANCE));
    cancelAnimationFrame(this.frame);

    if (win.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      win.scrollTo(0, to);
      return;
    }

    const start = performance.now();
    const step = (now: number) => {
      const elapsed = Math.min(now - start, DURATION);
      win.scrollTo(0, easeInOutCubic(elapsed, from, to - from, DURATION));
      if (elapsed < DURATION) this.frame = requestAnimationFrame(step);
    };
    this.frame = requestAnimationFrame(step);
  }
}
