import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { Pelicula } from '../../models/pelicula.model';
import { PeliculasService } from '../../services/peliculas.service';

@Component({
  selector: 'app-pelicula-detalle',
  templateUrl: './pelicula-detalle.component.html',
  styleUrls: ['./pelicula-detalle.component.scss'],
})
export class PeliculaDetalleComponent implements OnInit {
  pelicula: Pelicula | undefined;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly peliculasService: PeliculasService,
  ) {}

  ngOnInit(): void {
    // El id viene en la URL (/pelicula/:id) - Angular Router lo expone
    // a traves de ActivatedRoute.paramMap.
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id') ?? '';
      this.pelicula = this.peliculasService.buscarPorId(id);

      if (!this.pelicula) {
        // Si la pelicula no existe, redirigimos al inicio.
        this.router.navigate(['/']);
      }
    });
  }
}
