// src/app/child/child.component.ts
import { Component, OnInit, inject } from '@angular/core';
import { ApiService } from '../api.service'; // Importamos el servicio

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [], // No necesitamos CommonModule para @for/@if
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent implements OnInit {

  // 1. Inyectamos el servicio
  private apiService = inject(ApiService);

  // 2. Exponemos la señal (de solo lectura) a la plantilla
  // posts es una 'Signal<Post[]>'
  public posts = this.apiService.posts.asReadonly();

  ngOnInit(): void {
    // 3. Disparamos la carga de datos cuando el componente se inicia
    this.apiService.fetchPosts();
  }
}