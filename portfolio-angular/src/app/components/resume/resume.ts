import { Component } from '@angular/core';
import { EXPERIENCE } from '../../data/experience';

@Component({
  imports: [],
  selector: 'app-resume',
  templateUrl: './resume.html',
})
export class Resume {
  protected readonly jobs = EXPERIENCE;
}
