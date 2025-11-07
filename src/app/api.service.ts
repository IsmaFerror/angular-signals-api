// src/app/api.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';

// Definimos una interfaz simple para los datos
export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  // 1. Inyectamos HttpClient
  private http = inject(HttpClient);

  // 2. Creamos la señal (signal)
  // Es una señal de escritura (WritableSignal) que empieza como un array vacío.
  public posts = signal<Post[]>([]);

  // 3. Método para obtener y actualizar los datos
  public fetchPosts(): void {
    
    // Si ya hay datos, no los volvemos a pedir (opcional)
    if (this.posts().length > 0) {
      return;
    }

    this.http.get<Post[]>('https://jsonplaceholder.typicode.com/posts')
      .subscribe(data => {
        // 4. Usamos .set() para actualizar el valor de la señal
        // Todos los componentes/computados que lean esta señal reaccionarán.
        this.posts.set(data);
      });
  }
}