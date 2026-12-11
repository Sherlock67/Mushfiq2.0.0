import { Component } from '@angular/core';
import { RECOMMENDATIONS } from '../../data/recommendations';

@Component({
  imports: [],
  selector: 'app-recommendations',
  templateUrl: './recommendations.html',
})
export class Recommendations {
  protected readonly recommendations = RECOMMENDATIONS;
}
