import { Component } from '@angular/core';
import { Reveal } from '../../core/reveal';
import { EXPERIENCE } from '../../data/experience';

@Component({
  imports: [Reveal],
  selector: 'app-resume',
  templateUrl: './resume.html',
})
export class Resume {
  protected readonly jobs = EXPERIENCE;
}
