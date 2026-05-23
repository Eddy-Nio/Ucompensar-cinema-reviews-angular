// Modelo de Pelicula - estructura unica usada por la capa de datos
// y por los componentes que la consumen.
export interface Pelicula {
  id: string;
  titulo: string;
  ano: number;
  genero: string[];
  director: string;
  duracionMin: number;
  poster: string;
  rating: number;          // 0 a 10
  sinopsis: string;
  reparto: string[];
  resena: string;
}
