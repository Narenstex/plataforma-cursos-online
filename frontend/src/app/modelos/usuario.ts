export interface Usuario {
  _id?: string;
  nombre: string;
  correo: string;
  contraseña?: string;
  cursosInscritos?: string[];
  rol?: string;
  fechaRegistro?: Date;
}