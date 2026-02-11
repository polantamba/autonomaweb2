import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './features/home/home';
import { initFlowbite } from 'flowbite';
import { Acerca } from './features/acerca/acerca';
import { Consultas } from './features/consultas/consultas';
import { NavBar } from './shared/nav-bar/nav-bar';
import { Hero } from './shared/hero/hero';
import { Servicios } from './shared/servicios/servicios';
import { Footer } from './shared/footer/footer';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, NavBar, Hero, Servicios, Footer, Acerca,Consultas],  
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  ngOnInit(): void {
      initFlowbite();
    
  }
}

