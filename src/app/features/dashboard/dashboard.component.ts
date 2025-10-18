import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';
import { CategoriaService } from '../../core/services/categoria.service';
import { RolService } from '../../core/services/rol.service';
import { UnidadMedidaService } from '../../core/services/unidad-medida.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule,
    NavbarComponent,
    SidebarComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  loading = true;
  stats = {
    categorias: 0,
    roles: 0,
    unidadesMedida: 0
  };

  constructor(
    private categoriaService: CategoriaService,
    private rolService: RolService,
    private unidadMedidaService: UnidadMedidaService
  ) {}

  ngOnInit(): void {
    this.cargarEstadisticas();
  }

  cargarEstadisticas(): void {
    this.loading = true;

    forkJoin({
      categorias: this.categoriaService.obtenerTodas(),
      roles: this.rolService.obtenerTodos(),
      unidades: this.unidadMedidaService.obtenerTodas()
    }).subscribe({
      next: (data) => {
        this.stats.categorias = data.categorias.length;
        this.stats.roles = data.roles.length;
        this.stats.unidadesMedida = data.unidades.length;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar estadísticas:', error);
        this.loading = false;
      }
    });
  }
}
