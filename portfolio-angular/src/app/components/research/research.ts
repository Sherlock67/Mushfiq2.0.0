import { Component } from '@angular/core';
import { Reveal } from '../../core/reveal';
import { PUBLICATIONS } from '../../data/research';

@Component({
  imports: [Reveal],
  selector: 'app-research',
  templateUrl: './research.html',
})
export class Research {
  protected readonly papers = PUBLICATIONS;
}
