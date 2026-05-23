import { Component, OnInit } from '@angular/core';
import { Pelicula } from '../../models/pelicula.model';
import { PeliculasService } from '../../services/peliculas.service';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.scss'],
})
export class InicioComponent implements OnInit {
  peliculas: Pelicula[] = [];
  top: Pelicula[] = [];
  filtro = '';

  constructor(private readonly peliculasService: PeliculasService) {}

  ngOnInit(): void {
    this.peliculas = this.peliculasService.listar();
    this.top = this.peliculasService.top(5);
  }

  /** Filtrado por titulo o genero - se ejecuta en cada cambio del input. */
  get peliculasFiltradas(): Pelicula[] {
    const q = this.filtro.trim().toLowerCase();
    if (!q) return this.peliculas;
    return this.peliculas.filter(
      (p) =>
        p.titulo.toLowerCase().includes(q) ||
        p.genero.join(' ').toLowerCase().includes(q),
    );
  }

  // trackBy permite a Angular reutilizar los nodos del DOM al filtrar.
  trackById(_: number, p: Pelicula): string {
    return p.id;
  }
}
