import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Intro } from './components/intro/intro';
import { About } from './components/about/about';
import { Resume } from './components/resume/resume';
import { Research } from './components/research/research';
import { Competitions } from './components/competitions/competitions';
import { Works } from './components/works/works';
import { Recommendations } from './components/recommendations/recommendations';
import { Footer } from './components/footer/footer';
import { Preloader } from './components/preloader/preloader';

@Component({
  imports: [Preloader, Header, Intro, About, Resume, Research, Competitions, Works, Recommendations, Footer],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
