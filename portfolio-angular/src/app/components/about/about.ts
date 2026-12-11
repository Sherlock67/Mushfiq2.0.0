import { Component } from '@angular/core';
import { SKILL_GROUPS, STATS } from '../../data/about';
import { EXPERIENCE } from '../../data/experience';

@Component({
  imports: [],
  selector: 'app-about',
  templateUrl: './about.html',
})
export class About {
  protected readonly stats = STATS;
  protected readonly skillGroups = SKILL_GROUPS;
  protected readonly jobs = EXPERIENCE;
}
