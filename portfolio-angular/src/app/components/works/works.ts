import { Component } from '@angular/core';
import { WORKS } from '../../data/works';

@Component({
  imports: [],
  selector: 'app-works',
  templateUrl: './works.html',
})
export class Works {
  protected readonly works = WORKS;
}
