import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Asignatura } from '../../../model/asignatura';

@Component({
  selector: 'app-asignatura-detalle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './asignatura-detalle.html',
  styleUrl: './asignatura-detalle.css'
})
export class AsignaturaDetalle {
  @Input() asignatura: Asignatura | null = null;
  @Output() cerrar = new EventEmitter<void>();

  onCerrar() {
    this.cerrar.emit();
  }
}


