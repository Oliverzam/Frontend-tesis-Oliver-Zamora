import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'predictor', pathMatch: 'full' },
  {
    path: 'predictor',
    loadComponent: () =>
      import('./pages/predictor/predictor.component').then(m => m.PredictorComponent)
  }
];
