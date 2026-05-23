import { Component } from '@angular/core';

interface FormularioContacto {
  nombre: string;
  correo: string;
  asunto: string;
  mensaje: string;
}

@Component({
  selector: 'app-contactos',
  templateUrl: './contactos.component.html',
  styleUrls: ['./contactos.component.scss'],
})
export class ContactosComponent {
  modelo: FormularioContacto = {
    nombre: '',
    correo: '',
    asunto: 'sugerencia',
    mensaje: '',
  };

  enviado = false;
  fecha: string | null = null;

  enviar(): void {
    // En un entorno real, aqui llamariamos a un servicio HTTP que
    // envia el mensaje al backend. Para la actividad academica
    // mostramos la confirmacion en pantalla.
    this.fecha = new Date().toLocaleString('es-CO');
    this.enviado = true;
  }

  reiniciar(): void {
    this.modelo = { nombre: '', correo: '', asunto: 'sugerencia', mensaje: '' };
    this.enviado = false;
    this.fecha = null;
  }
}
