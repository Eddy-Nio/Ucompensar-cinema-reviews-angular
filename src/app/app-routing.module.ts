import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { InicioComponent } from './pages/inicio/inicio.component';
import { ContactosComponent } from './pages/contactos/contactos.component';
import { PeliculaDetalleComponent } from './pages/pelicula-detalle/pelicula-detalle.component';

// Rutas de la aplicacion - Angular Router se encarga de mapear cada URL
// a su componente sin recargar la pagina (SPA).
const routes: Routes = [
  { path: '', component: InicioComponent, title: 'CineReseñas - Inicio' },
  { path: 'inicio', redirectTo: '', pathMatch: 'full' },
  { path: 'contactos', component: ContactosComponent, title: 'CineReseñas - Contactos' },
  { path: 'pelicula/:id', component: PeliculaDetalleComponent, title: 'CineReseñas - Detalle' },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
