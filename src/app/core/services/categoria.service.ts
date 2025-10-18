import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Categoria } from '../models/categoria.model';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {
  private endpoint = '/api/categorias';

  constructor(private apiService: ApiService) {}

  obtenerTodas(): Observable<Categoria[]> {
    return this.apiService.get<Categoria[]>(this.endpoint);
  }

  obtenerPorId(id: number): Observable<Categoria> {
    return this.apiService.get<Categoria>(`${this.endpoint}/${id}`);
  }

  crear(categoria: Partial<Categoria>): Observable<Categoria> {
    return this.apiService.post<Categoria>(this.endpoint, categoria);
  }

  actualizar(id: number, categoria: Partial<Categoria>): Observable<Categoria> {
    return this.apiService.put<Categoria>(`${this.endpoint}/${id}`, categoria);
  }

  eliminar(id: number): Observable<void> {
    return this.apiService.delete<void>(`${this.endpoint}/${id}`);
  }
}
