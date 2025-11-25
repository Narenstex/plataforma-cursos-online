export interface Curso {
  _id?: string;
  titulo: string;
  descripcion: string;
  instructor: string;
  categoria: string;
  precio: number;
  duracion: string;
  nivel: string;
  imagen: string;
  calificacion: number;
  estudiantes: number;
  loQueAprenderas?: string[];
  requisitos?: string[];
  fechaCreacion?: Date;
}