import { Component } from '@angular/core';
import { Reveal } from '../../core/reveal';
import { WORKS } from '../../data/works';

@Component({
  imports: [Reveal],
  selector: 'app-works',
  templateUrl: './works.html',
})
export class Works {
  protected readonly works = WORKS;
}
