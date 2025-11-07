// src/app/main/main.component.ts

import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // <- 1. Importar RouterModule

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [
    RouterModule // <- 2. Añadirlo al array 'imports'
  ],
  templateUrl: './main.component.html',
  styleUrl: './main.component.css'
})
export class MainComponent {

  // Para este ejemplo, la clase del componente puede estar vacía.
  // Su único propósito es mostrar el HTML y el <router-outlet> donde
  // se cargarán las rutas hijas.

}