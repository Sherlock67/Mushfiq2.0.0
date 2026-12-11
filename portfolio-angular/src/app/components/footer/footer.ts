import { DOCUMENT } from '@angular/common';
import { Component, afterNextRender, inject, signal } from '@angular/core';
import { Reveal } from '../../core/reveal';
import { SmoothScroll } from '../../core/smooth-scroll';
import { CV_URL } from '../../data/profile';
import { FOOTER_SOCIAL } from '../../data/social';
import { Contact } from '../contact/contact';

/** show the back-to-top button once the page is scrolled this far */
const SHOW_AFTER_PX = 900;

@Component({
  imports: [Contact, Reveal, SmoothScroll],
  selector: 'app-footer',
  templateUrl: './footer.html',
  host: { '(window:scroll)': 'update()' },
})
export class Footer {
  private readonly doc = inject(DOCUMENT);
  protected readonly social = FOOTER_SOCIAL;
  protected readonly cvUrl = CV_URL;
  protected readonly showTop = signal(false);

  constructor() {
    afterNextRender(() => this.update());
  }

  protected update(): void {
    this.showTop.set((this.doc.defaultView?.scrollY ?? 0) >= SHOW_AFTER_PX);
  }
}
