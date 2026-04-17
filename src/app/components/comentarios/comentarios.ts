import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-comentarios',
  templateUrl: './comentarios.html',
  styleUrls: ['./comentarios.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})

export class ComentariosComponent implements OnInit {
  comentarios: any[] = [];
  nombre = '';
  comentario = '';
  mensaje = '';
  contador = 0;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.obtenerComentarios();
  }

  obtenerComentarios() {
    this.api.getComments().subscribe((res: any) => {
      // Filtramos para evitar registros de la API que vengan rotos o sin nombre
      this.comentarios = res.filter((c: any) => c.name && c.body).slice(0, 100);
      this.contador = this.comentarios.length;
    });
  }

  enviarComentario() {
    // VALIDACIÓN: Evita enviar si los campos están vacíos
    if (!this.nombre.trim() || !this.comentario.trim()) {
      this.mensaje = '⚠️ Por favor, completa todos los campos';
      setTimeout(() => this.mensaje = '', 3000);
      return;
    }

    const nuevoComentario = {
      name: this.nombre,
      body: this.comentario,
      email: 'test@test.com'
    };

    this.api.addComment(nuevoComentario).subscribe((res: any) => {
      // Forzamos que el nombre y body se mantengan si la API devuelve algo raro
      res.name = this.nombre; 
      res.body = this.comentario;
      res.fecha = new Date().toLocaleString();

      this.comentarios.unshift(res);
      this.contador++;

      this.mensaje = 'Comentario enviado correctamente ✔';
      this.nombre = '';
      this.comentario = '';

      setTimeout(() => this.mensaje = '', 3000);
    });
  }
}