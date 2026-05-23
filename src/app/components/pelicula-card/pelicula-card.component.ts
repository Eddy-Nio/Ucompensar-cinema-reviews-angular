import { Component, Input } from '@angular/core';
import { Pelicula } from '../../models/pelicula.model';

// Componente "tonto" (presentational): recibe la pelicula via @Input
// y solo se encarga de renderizarla. La pagina de Inicio le pasa los
// datos. Asi la tarjeta es reutilizable en cualquier listado.
@Component({
  selector: 'app-pelicula-card',
  templateUrl: './pelicula-card.component.html',
  styleUrls: ['./pelicula-card.component.scss'],
})
export class PeliculaCardComponent {
  @Input({ required: true }) pelicula!: Pelicula;
}
