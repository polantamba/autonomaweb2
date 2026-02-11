import { Component } from '@angular/core';

@Component({
  selector: 'app-servicios',
  imports: [],
  templateUrl: './servicios.html',
  styleUrl: './servicios.css',
})
export class Servicios {

  subtitulo: string = "Cuidamos a los que mas quieres con servicios de calidad";
  servicioSeleccionado: string = "Ninguno";

  servicios = [
    {
      id: 1,
      nombre: 'Consulta General',
      descripcion: 'Revisión completa de la salud de tu mascota.',
      imagen: "https://media.istockphoto.com/id/2187629514/photo/veterinarians-examining-dog-in-modern-animal-clinic.jpg?s=2048x2048&w=is&k=20&c=mzGLQ9jZW5jvKL-sUd8pq6SVCFzi0tpdK8YefJJL3Ig=",
      activo: true
    },
    {
      id: 2,
      nombre: 'Vacunación',
      descripcion: 'Aplicación de vacunas para prevenir enfermedades comunes.',
      imagen: "https://media.istockphoto.com/id/1832795062/photo/doing-vaccination-by-syringe-dog-in-veterinary-clinic-with-two-doctors.jpg?s=2048x2048&w=is&k=20&c=csss8hhFq_4fySrSqw3WC0UfOwtDBDDvajbbZsRd1Ic=",
      activo: true
    },
    {
      id: 3,
      nombre: 'Cirugía',
      descripcion: 'Procedimientos quirúrgicos necesarios para la salud de tu mascota.',
      imagen: "https://media.istockphoto.com/id/1190489310/photo/veterinarian-checking-dog-on-a-examination-table-with-stethoscope.jpg?s=2048x2048&w=is&k=20&c=9w48OA8REKmdvsb6g-_wrV5YL00WB1bDyhXBkhNiG9o=",
      activo: false
    }
  ];

  serviciosFiltrados = this.servicios;

  seleccionar(nombre: string) {
    this.servicioSeleccionado = nombre;
  }

  busqueda(event: Event) {
    const valor = (event.target as HTMLInputElement).value;
    this.subtitulo=`Resultados de búsqueda para: ${valor}`;
    this.serviciosFiltrados = this.servicios.filter(s =>
    s.nombre.toLowerCase().includes(valor.toLowerCase())
    )
  }

}
