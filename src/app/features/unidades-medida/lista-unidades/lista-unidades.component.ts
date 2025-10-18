import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { UnidadMedidaService } from '../../../core/services/unidad-medida.service';
import { UnidadMedida } from '../../../core/models/unidad-medida.model';
import { FormUnidadComponent } from '../form-unidad/form-unidad.component';

@Component({
  selector: 'app-lista-unidades',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatProgressSpinnerModule,
    NavbarComponent,
    SidebarComponent
  ],
  templateUrl: './lista-unidades.component.html',
  styleUrls: ['./lista-unidades.component.scss']
})
export class ListaUnidadesComponent implements OnInit {
  unidades: UnidadMedida[] = [];
  displayedColumns: string[] = ['id_unidad_medida', 'nombre_unidad_medida', 'abreviatura', 'acciones'];
  loading = false;

  constructor(
    private unidadMedidaService: UnidadMedidaService,
    private dialog: MatDialog,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.cargarUnidades();
  }

  cargarUnidades(): void {
    this.loading = true;
    this.unidadMedidaService.obtenerTodas().subscribe({
      next: (data) => {
        this.unidades = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar unidades de medida:', error);
        this.loading = false;
      }
    });
  }

  abrirDialogoNuevo(): void {
    const dialogRef = this.dialog.open(FormUnidadComponent, {
      width: '500px',
      data: {}
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.crear(result);
      }
    });
  }

  abrirDialogoEditar(unidad: UnidadMedida): void {
    const dialogRef = this.dialog.open(FormUnidadComponent, {
      width: '500px',
      data: { unidad }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result && unidad.id_unidad_medida) {
        this.actualizar(unidad.id_unidad_medida, result);
      }
    });
  }

  crear(unidad: Partial<UnidadMedida>): void {
    this.unidadMedidaService.crear(unidad).subscribe({
      next: () => {
        this.toastr.success('Unidad de medida creada exitosamente', 'Éxito');
        this.cargarUnidades();
      },
      error: (error) => {
        console.error('Error al crear unidad de medida:', error);
      }
    });
  }

  actualizar(id: number, unidad: Partial<UnidadMedida>): void {
    this.unidadMedidaService.actualizar(id, unidad).subscribe({
      next: () => {
        this.toastr.success('Unidad de medida actualizada exitosamente', 'Éxito');
        this.cargarUnidades();
      },
      error: (error) => {
        console.error('Error al actualizar unidad de medida:', error);
      }
    });
  }

  confirmarEliminar(unidad: UnidadMedida): void {
    Swal.fire({
      title: '¿Está seguro?',
      text: `¿Desea eliminar la unidad de medida "${unidad.nombre_unidad_medida}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e74c3c',
      cancelButtonColor: '#95a5a6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed && unidad.id_unidad_medida) {
        this.eliminar(unidad.id_unidad_medida);
      }
    });
  }

  eliminar(id: number): void {
    this.unidadMedidaService.eliminar(id).subscribe({
      next: () => {
        this.toastr.success('Unidad de medida eliminada exitosamente', 'Éxito');
        this.cargarUnidades();
      },
      error: (error) => {
        console.error('Error al eliminar unidad de medida:', error);
      }
    });
  }
}
