import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { PeliculaCardComponent } from './components/pelicula-card/pelicula-card.component';

import { InicioComponent } from './pages/inicio/inicio.component';
import { ContactosComponent } from './pages/contactos/contactos.component';
import { PeliculaDetalleComponent } from './pages/pelicula-detalle/pelicula-detalle.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    PeliculaCardComponent,
    InicioComponent,
    ContactosComponent,
    PeliculaDetalleComponent,
  ],
  imports: [BrowserModule, FormsModule, AppRoutingModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
