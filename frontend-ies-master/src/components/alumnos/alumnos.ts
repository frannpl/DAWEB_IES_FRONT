import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Alumno } from '../../model/alumno';
import { AlumnoService } from '../../services/alumno-service';
import { AlumnoDetalle } from './alumno-detalle/alumno-detalle'; // Importamos el hijo

@Component({
  selector: 'app-alumnos',
  standalone: true,
  imports: [CommonModule, AlumnoDetalle], // Lo añadimos a los imports
  templateUrl: './alumnos.html',
  styleUrl: './alumnos.css',
})
export class Alumnos implements OnInit {
  
  alumnos: Alumno[] = [];
  alumnoSeleccionado: Alumno | null = null; // Variable para el @Input
  
  constructor(
    private alumnoService: AlumnoService
  ){};

  ngOnInit(): void {
    this.alumnoService.getAlumnos().subscribe(data => {
      this.alumnos = data;
    })
  }

  // Metodo para capturar el click y pedir el detalle al servidor
  seleccionar(a: Alumno) {
    this.alumnoService.getAlumnoById(a.id).subscribe(data => {
      this.alumnoSeleccionado = data;
    });
  }
}
