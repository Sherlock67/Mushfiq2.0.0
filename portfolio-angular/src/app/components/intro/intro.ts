import { Component } from '@angular/core';
import { SmoothScroll } from '../../core/smooth-scroll';
import { CV_URL } from '../../data/profile';
import { INTRO_SOCIAL } from '../../data/social';

@Component({
  imports: [SmoothScroll],
  selector: 'app-intro',
  templateUrl: './intro.html',
})
export class Intro {
  protected readonly social = INTRO_SOCIAL;
  protected readonly cvUrl = CV_URL;
}
