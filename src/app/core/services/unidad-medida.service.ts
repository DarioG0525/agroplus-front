import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { UnidadMedida } from '../models/unidad-medida.model';

@Injectable({
  providedIn: 'root'
})
export class UnidadMedidaService {
  private endpoint = '/api/unidades-medida';

  constructor(private apiService: ApiService) {}

  obtenerTodas(): Observable<UnidadMedida[]> {
    return this.apiService.get<UnidadMedida[]>(this.endpoint);
  }

  obtenerPorId(id: number): Observable<UnidadMedida> {
    return this.apiService.get<UnidadMedida>(`${this.endpoint}/${id}`);
  }

  crear(unidad: Partial<UnidadMedida>): Observable<UnidadMedida> {
    return this.apiService.post<UnidadMedida>(this.endpoint, unidad);
  }

  actualizar(id: number, unidad: Partial<UnidadMedida>): Observable<UnidadMedida> {
    return this.apiService.put<UnidadMedida>(`${this.endpoint}/${id}`, unidad);
  }

  eliminar(id: number): Observable<void> {
    return this.apiService.delete<void>(`${this.endpoint}/${id}`);
  }
}
