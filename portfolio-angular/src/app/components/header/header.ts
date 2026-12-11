import { DOCUMENT } from '@angular/common';
import { Component, afterNextRender, effect, inject, signal } from '@angular/core';
import { SmoothScroll } from '../../core/smooth-scroll';
import { ThemeService } from '../../core/theme.service';
import { NAV_LINKS } from '../../data/profile';

@Component({
  imports: [SmoothScroll],
  selector: 'app-header',
  templateUrl: './header.html',
  host: {
    '(window:scroll)': 'onScroll()',
    '(window:resize)': 'onResize()',
  },
})
export class Header {
  private readonly doc = inject(DOCUMENT);
  protected readonly theme = inject(ThemeService);
  protected readonly navLinks = NAV_LINKS;

  protected readonly menuOpen = signal(false);
  /** header states while scrolling past the hero */
  protected readonly sticky = signal(false);
  protected readonly offset = signal(false);
  protected readonly scrolling = signal(false);
  /** id of the section currently in view (highlights its menu link) */
  protected readonly activeId = signal<string | null>('intro');

  constructor() {
    // the mobile menu styles hang off a class on <body>
    effect(() => this.doc.body.classList.toggle('menu-is-open', this.menuOpen()));
    afterNextRender(() => this.onScroll());
  }

  protected toggleMenu(event: Event): void {
    event.preventDefault();
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    // only the mobile layout (900px and below) has a menu to close
    if (this.doc.defaultView?.matchMedia('(max-width: 900px)').matches) this.menuOpen.set(false);
  }

  protected onResize(): void {
    if (this.doc.defaultView?.matchMedia('(min-width: 901px)').matches) this.menuOpen.set(false);
  }

  protected onScroll(): void {
    const y = this.doc.defaultView?.scrollY ?? 0;

    const hero = this.doc.getElementById('intro');
    if (hero) {
      const trigger = hero.offsetHeight - 170;
      this.sticky.set(y > trigger);
      this.offset.set(y > trigger + 20);
      this.scrolling.set(y > trigger + 150);
    }

    // scroll spy: the section whose box contains the scroll position (minus a 50px lead)
    let active: string | null = null;
    for (const { href } of this.navLinks) {
      const section = this.doc.getElementById(href.slice(1));
      if (!section) continue;
      const top = section.getBoundingClientRect().top + y - 50;
      if (y > top && y <= top + section.offsetHeight) active = section.id;
    }
    this.activeId.set(active);
  }
}
