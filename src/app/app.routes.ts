// src/app/app.routes.ts
import { Routes } from '@angular/router';

// Importamos los componentes
import { MainComponent } from './main/main.component';
import { ChildComponent } from './child/child.component';

export const routes: Routes = [
  {
    path: 'main',
    component: MainComponent,
    children: [
      // Ruta hija: Se accede como /main/child
      { path: 'child', component: ChildComponent }
    ]
  },
  {
    // Ruta de navegación: Se accede como /child-nav
    path: 'child-nav',
    component: ChildComponent
  },
  // Redirección por defecto
  {
    path: '',
    redirectTo: 'main',
    pathMatch: 'full'
  }
];