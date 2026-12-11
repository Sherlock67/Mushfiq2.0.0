import { Component } from '@angular/core';
import { Reveal } from '../../core/reveal';
import { RECOMMENDATIONS } from '../../data/recommendations';

@Component({
  imports: [Reveal],
  selector: 'app-recommendations',
  templateUrl: './recommendations.html',
})
export class Recommendations {
  protected readonly recommendations = RECOMMENDATIONS;
}
