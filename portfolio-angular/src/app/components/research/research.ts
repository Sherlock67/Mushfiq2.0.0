import { Component } from '@angular/core';
import { PUBLICATIONS } from '../../data/research';

@Component({
  imports: [],
  selector: 'app-research',
  templateUrl: './research.html',
})
export class Research {
  protected readonly papers = PUBLICATIONS;
}
