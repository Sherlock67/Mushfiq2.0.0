import { Component } from '@angular/core';
import { Reveal } from '../../core/reveal';
import { COMPETITIONS } from '../../data/competitions';

@Component({
  imports: [Reveal],
  selector: 'app-competitions',
  templateUrl: './competitions.html',
})
export class Competitions {
  protected readonly competitions = COMPETITIONS;
}
