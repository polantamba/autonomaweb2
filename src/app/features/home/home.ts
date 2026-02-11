import { Component } from '@angular/core';

import { Servicios } from '../../shared/servicios/servicios';
import { Pacientes } from "../../shared/pacientes/pacientes";
import { Hero } from '../hero/hero';

@Component({
  selector: 'app-home',
  imports: [Hero, Servicios, Pacientes],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
