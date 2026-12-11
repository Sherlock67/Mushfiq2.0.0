import { DOCUMENT } from '@angular/common';
import { DestroyRef, Directive, ElementRef, Injectable, inject, signal } from '@angular/core';

/** elements that come into view together fade in one after another, this far apart */
const STAGGER_MS = 100;
/** ...but never wait longer than this many steps, so the last one is not left behind */
const MAX_STAGGER_STEPS = 4;
/** safety net in case the browser never reports the end of the fade (see Reveal.finish) */
const FALLBACK_MS = 1500;

/** called once per element: the delay to fade in with, or null to just show it now */
type ShowCallback = (delayMs: number | null) => void;

/**
 * One IntersectionObserver for the whole page. The browser tells it when a watched element
 * scrolls into view, so there is no scroll listener doing work on every scroll event.
 */
@Injectable({ providedIn: 'root' })
export class RevealObserver {
  private readonly win = inject(DOCUMENT).defaultView;
  private readonly callbacks = new Map<Element, ShowCallback>();
  private observer?: IntersectionObserver;

  /**
   * Off when the browser has no IntersectionObserver, or the visitor's system asks for
   * reduced motion. Then nothing is hidden and the page looks exactly as before.
   */
  readonly enabled =
    !!this.win &&
    'IntersectionObserver' in this.win &&
    !this.win.matchMedia('(prefers-reduced-motion: reduce)').matches;

  observe(el: Element, onShow: ShowCallback): void {
    this.observer ??= new IntersectionObserver((entries) => this.handle(entries), {
      // count an element as "in view" once its top passes 90% of the screen height
      rootMargin: '0px 0px -10% 0px',
    });
    this.callbacks.set(el, onShow);
    this.observer.observe(el);
  }

  unobserve(el: Element): void {
    this.callbacks.delete(el);
    this.observer?.unobserve(el);
  }

  private handle(entries: IntersectionObserverEntry[]): void {
    let step = 0;
    for (const entry of entries) {
      const onShow = this.callbacks.get(entry.target);
      if (!onShow) continue;

      if (entry.isIntersecting) {
        // everything in this batch entered the screen at the same moment: stagger them
        onShow(Math.min(step++, MAX_STAGGER_STEPS) * STAGGER_MS);
      } else if (entry.boundingClientRect.bottom < 0) {
        // already above the screen when first checked (page opened or reloaded halfway down):
        // show it straight away so scrolling back up never finds an empty gap
        onShow(null);
      } else {
        continue; // still below the screen: keep waiting
      }
      this.unobserve(entry.target); // each element animates only once
    }
  }
}

type State = 'off' | 'hidden' | 'showing' | 'done';

/**
 * Fades an element in and up the first time it scrolls into view.
 * Usage: <article appReveal>...</article>
 *
 * The look lives in src/styles.css (.reveal and .reveal.is-revealed). When the fade is over,
 * both classes are removed, so the element is left with only its own CSS (hover effects included).
 */
@Directive({
  selector: '[appReveal]',
  host: {
    '[class.reveal]': 'state() === "hidden" || state() === "showing"',
    '[class.is-revealed]': 'state() === "showing"',
    '[style.--reveal-delay]': 'delay()',
    '(transitionend)': 'finish($event)',
  },
})
export class Reveal {
  protected readonly state = signal<State>('off');
  protected readonly delay = signal<string | null>(null);
  private readonly el: HTMLElement = inject(ElementRef).nativeElement;
  private timer = 0;

  constructor() {
    const reveals = inject(RevealObserver);
    if (!reveals.enabled) return; // state stays 'off': nothing is hidden

    this.state.set('hidden');
    reveals.observe(this.el, (delayMs) => {
      if (delayMs === null) {
        this.state.set('done');
        return;
      }
      this.delay.set(`${delayMs}ms`);
      this.state.set('showing');
      this.timer = window.setTimeout(() => this.finish(), delayMs + FALLBACK_MS);
    });

    inject(DestroyRef).onDestroy(() => {
      reveals.unobserve(this.el);
      clearTimeout(this.timer);
    });
  }

  protected finish(event?: TransitionEvent): void {
    // transitionend bubbles up from children too (a link's hover colour, for example):
    // only the end of this element's own fade counts
    if (event && (event.target !== this.el || event.propertyName !== 'opacity')) return;
    if (this.state() !== 'showing') return;
    clearTimeout(this.timer);
    this.delay.set(null);
    this.state.set('done');
  }
}
