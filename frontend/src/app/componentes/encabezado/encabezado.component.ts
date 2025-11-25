import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-encabezado',
  templateUrl: './encabezado.component.html',
  styleUrls: ['./encabezado.component.css']
})
export class EncabezadoComponent {
  terminoBusqueda: string = '';

  constructor(private router: Router) {}

  buscar(): void {
    if (this.terminoBusqueda.trim()) {
      this.router.navigate(['/cursos'], { 
        queryParams: { busqueda: this.terminoBusqueda } 
      });
    }
  }
}