import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  {
    path: 'home',
    loadComponent: () =>
      import('./home/home').then(m => m.Home)
  },

  {
    path: 'projects',
    loadComponent: () =>
      import('./projects/projects').then(m => m.Projects)
  },

  {
    path: 'experiences',
    loadComponent: () =>
      import('./experiences/experiences').then(m => m.Experiences)
  },

  { path: '**', redirectTo: 'home' }
];
