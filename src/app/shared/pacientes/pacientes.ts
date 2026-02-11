import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pacientes',
  imports: [FormsModule, CommonModule],
  templateUrl: './pacientes.html',
  styleUrl: './pacientes.css',
})
export class Pacientes {

  nombreFiltro: string = '';
  
  pacientes = [
    { nombre: 'Firulais', especie: 'Perro', urgencia: 'Alta', recuperacion: 85 },
    { nombre: 'Misu', especie: 'Gato', urgencia: 'Media', recuperacion: 60 },
    { nombre: 'Nemo', especie: 'Pez', urgencia: 'Baja', recuperacion: 30 },
  ];

}
