import { Injectable } from '@angular/core';
import { Pelicula } from '../models/pelicula.model';

// Datos de las 8 peliculas migradas desde el proyecto HTML/CSS/JS
// de la etapa de Profundizacion. En una version real estarian en
// una API REST, pero para el alcance de la actividad se mantienen
// en memoria como cualquier dataset mock de Angular.
const DATA: Pelicula[] = [
  {
    id: 'oppenheimer',
    titulo: 'Oppenheimer',
    ano: 2023,
    genero: ['Drama', 'Historico'],
    director: 'Christopher Nolan',
    duracionMin: 180,
    poster: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
    rating: 8.4,
    sinopsis: 'Historia del fisico J. Robert Oppenheimer y su rol en el desarrollo de la bomba atomica durante el Proyecto Manhattan.',
    reparto: ['Cillian Murphy', 'Emily Blunt', 'Robert Downey Jr.', 'Matt Damon'],
    resena: 'Nolan construye un drama denso, oscuro y emocionalmente devastador. El uso del IMAX en blanco y negro para los flashbacks y la edicion no lineal exigen al espectador, pero entregan una pelicula intensa y sin concesiones sobre la responsabilidad cientifica.',
  },
  {
    id: 'avengers',
    titulo: 'Avengers: Endgame',
    ano: 2019,
    genero: ['Accion', 'Aventura', 'Ciencia ficcion'],
    director: 'Anthony y Joe Russo',
    duracionMin: 181,
    poster: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
    rating: 8.4,
    sinopsis: 'Tras los devastadores eventos de Infinity War, los Vengadores se reunen una vez mas para revertir las acciones de Thanos y restaurar el equilibrio.',
    reparto: ['Robert Downey Jr.', 'Chris Evans', 'Scarlett Johansson', 'Chris Hemsworth'],
    resena: 'Cierre epico de una saga de 11 anos. Hay fan service, pero esta justificado por el peso emocional y la coreografia de los actos finales. Una pelicula que entiende su rol cultural.',
  },
  {
    id: 'batman',
    titulo: 'The Batman',
    ano: 2022,
    genero: ['Accion', 'Crimen', 'Drama'],
    director: 'Matt Reeves',
    duracionMin: 176,
    poster: 'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg',
    rating: 7.8,
    sinopsis: 'Cuando un sadico asesino siembra el miedo en Gotham, Batman debe enfrentar al elemento mas corrupto y siniestro de la ciudad.',
    reparto: ['Robert Pattinson', 'Zoe Kravitz', 'Paul Dano', 'Colin Farrell'],
    resena: 'Mas neo-noir que cinta de superheroes. Pattinson interpreta a un Bruce Wayne joven, dolido y obsesivo. La fotografia de Greig Fraser es de las mejores del genero en la decada.',
  },
  {
    id: 'dune',
    titulo: 'Dune',
    ano: 2021,
    genero: ['Aventura', 'Ciencia ficcion'],
    director: 'Denis Villeneuve',
    duracionMin: 155,
    poster: 'https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg',
    rating: 8.0,
    sinopsis: 'El joven Paul Atreides, brillante y talentoso, viaja al planeta mas peligroso del universo para asegurar el futuro de su familia y de su pueblo.',
    reparto: ['Timothee Chalamet', 'Rebecca Ferguson', 'Oscar Isaac', 'Jason Momoa'],
    resena: 'Villeneuve respeta el material de Herbert sin convertirlo en una clase de historia. La escala, el diseno sonoro de Hans Zimmer y el sentido de la geopolitica imperial elevan la pelicula muy por encima del blockbuster promedio.',
  },
  {
    id: 'parasitos',
    titulo: 'Parasitos',
    ano: 2019,
    genero: ['Drama', 'Thriller'],
    director: 'Bong Joon-ho',
    duracionMin: 132,
    poster: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
    rating: 8.5,
    sinopsis: 'Una familia humilde idea un plan para infiltrarse como empleados en la casa de una familia rica.',
    reparto: ['Song Kang-ho', 'Lee Sun-kyun', 'Cho Yeo-jeong', 'Park So-dam'],
    resena: 'Bong Joon-ho convierte una premisa de comedia negra en una de las mejores peliculas de la decada sobre desigualdad. El giro a la mitad del segundo acto reordena por completo lo que crees que estas viendo.',
  },
  {
    id: 'spiderman',
    titulo: 'Spider-Man: No Way Home',
    ano: 2021,
    genero: ['Accion', 'Aventura', 'Ciencia ficcion'],
    director: 'Jon Watts',
    duracionMin: 148,
    poster: 'https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg',
    rating: 8.2,
    sinopsis: 'Peter Parker, ahora desenmascarado, ya no puede separar su vida normal de los enormes riesgos de ser un superheroe.',
    reparto: ['Tom Holland', 'Zendaya', 'Benedict Cumberbatch', 'Willem Dafoe'],
    resena: 'Un crossover que pudo ser puro fan service y termino siendo una reflexion sobre legado y responsabilidad. Tobey Maguire y Andrew Garfield se ganan cada escena.',
  },
  {
    id: 'mision-imposible',
    titulo: 'Mision Imposible: Sentencia Mortal',
    ano: 2023,
    genero: ['Accion', 'Aventura', 'Thriller'],
    director: 'Christopher McQuarrie',
    duracionMin: 163,
    poster: 'https://image.tmdb.org/t/p/w500/JCcOPdjJrwbk3LbeWg3vDH5kQz.jpg',
    rating: 7.8,
    sinopsis: 'Ethan Hunt y su equipo deben rastrear una nueva arma aterradora antes de que caiga en manos equivocadas.',
    reparto: ['Tom Cruise', 'Hayley Atwell', 'Ving Rhames', 'Simon Pegg'],
    resena: 'Las secuencias practicas siguen siendo el referente del cine de accion contemporaneo. La tension creciente entre el equipo y la IA Entity le da peso a una franquicia que ya iba en su septima entrega.',
  },
  {
    id: 'thunderbolts',
    titulo: 'Thunderbolts',
    ano: 2025,
    genero: ['Accion', 'Aventura', 'Ciencia ficcion'],
    director: 'Jake Schreier',
    duracionMin: 126,
    poster: 'https://image.tmdb.org/t/p/w500/9aBnoUASrLEbcDA50ApwYS2OPYS.jpg',
    rating: 7.5,
    sinopsis: 'Un grupo de antiheroes con un pasado oscuro es reclutado para una mision que podria redimirlos o destruirlos.',
    reparto: ['Florence Pugh', 'Sebastian Stan', 'Wyatt Russell', 'David Harbour'],
    resena: 'La apuesta del MCU por personajes mas grises funciona porque el guion les da motivaciones reales en lugar de chistes. Florence Pugh sostiene la pelicula sobre sus hombros.',
  },
];

@Injectable({ providedIn: 'root' })
export class PeliculasService {
  /** Devuelve la lista completa de peliculas. */
  listar(): Pelicula[] {
    return DATA;
  }

  /** Busca una pelicula por su id (slug) - usado por la pagina de detalle. */
  buscarPorId(id: string): Pelicula | undefined {
    return DATA.find((p) => p.id === id);
  }

  /** Top N peliculas por rating, ordenadas de mayor a menor. */
  top(n = 5): Pelicula[] {
    return [...DATA].sort((a, b) => b.rating - a.rating).slice(0, n);
  }
}
