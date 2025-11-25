import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiService } from './api.service';
import { Curso } from '../modelos/curso';

interface RespuestaAPI {
  exito: boolean;
  cantidad?: number;
  datos: Curso[] | Curso;
  mensaje?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CursosService {

  constructor(private apiService: ApiService) { }

  obtenerTodosCursos(): Observable<Curso[]> {
    return this.apiService.obtener<RespuestaAPI>('/cursos').pipe(
      map(respuesta => respuesta.datos as Curso[])
    );
  }

  obtenerCursoPorId(id: string): Observable<Curso> {
    return this.apiService.obtener<RespuestaAPI>(`/cursos/${id}`).pipe(
      map(respuesta => respuesta.datos as Curso)
    );
  }

  buscarCursos(termino: string): Observable<Curso[]> {
    return this.apiService.obtener<RespuestaAPI>(`/cursos?busqueda=${termino}`).pipe(
      map(respuesta => respuesta.datos as Curso[])
    );
  }

  filtrarPorCategoria(categoria: string): Observable<Curso[]> {
    return this.apiService.obtener<RespuestaAPI>(`/cursos?categoria=${categoria}`).pipe(
      map(respuesta => respuesta.datos as Curso[])
    );
  }

  filtrarPorNivel(nivel: string): Observable<Curso[]> {
    return this.apiService.obtener<RespuestaAPI>(`/cursos?nivel=${nivel}`).pipe(
      map(respuesta => respuesta.datos as Curso[])
    );
  }

  crearCurso(curso: Curso): Observable<Curso> {
    return this.apiService.crear<RespuestaAPI>('/cursos', curso).pipe(
      map(respuesta => respuesta.datos as Curso)
    );
  }
}