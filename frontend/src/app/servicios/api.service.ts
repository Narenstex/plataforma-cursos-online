import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private urlBase = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  obtener<T>(endpoint: string): Observable<T> {
    return this.http.get<T>(`${this.urlBase}${endpoint}`);
  }

  crear<T>(endpoint: string, datos: any): Observable<T> {
    return this.http.post<T>(`${this.urlBase}${endpoint}`, datos);
  }

  actualizar<T>(endpoint: string, datos: any): Observable<T> {
    return this.http.put<T>(`${this.urlBase}${endpoint}`, datos);
  }

  eliminar<T>(endpoint: string): Observable<T> {
    return this.http.delete<T>(`${this.urlBase}${endpoint}`);
  }
}