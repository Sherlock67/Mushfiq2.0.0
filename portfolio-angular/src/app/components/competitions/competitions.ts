import { Component } from '@angular/core';
import { COMPETITIONS } from '../../data/competitions';

@Component({
  imports: [],
  selector: 'app-competitions',
  templateUrl: './competitions.html',
})
export class Competitions {
  protected readonly competitions = COMPETITIONS;
}
