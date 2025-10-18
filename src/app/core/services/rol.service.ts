import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Rol } from '../models/rol.model';

@Injectable({
  providedIn: 'root'
})
export class RolService {
  private endpoint = '/api/roles';

  constructor(private apiService: ApiService) {}

  obtenerTodos(): Observable<Rol[]> {
    return this.apiService.get<Rol[]>(this.endpoint);
  }

  obtenerPorId(id: number): Observable<Rol> {
    return this.apiService.get<Rol>(`${this.endpoint}/${id}`);
  }

  crear(rol: Partial<Rol>): Observable<Rol> {
    return this.apiService.post<Rol>(this.endpoint, rol);
  }

  actualizar(id: number, rol: Partial<Rol>): Observable<Rol> {
    return this.apiService.put<Rol>(`${this.endpoint}/${id}`, rol);
  }

  eliminar(id: number): Observable<void> {
    return this.apiService.delete<void>(`${this.endpoint}/${id}`);
  }
}
