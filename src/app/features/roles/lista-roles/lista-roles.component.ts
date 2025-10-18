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
import { RolService } from '../../../core/services/rol.service';
import { Rol } from '../../../core/models/rol.model';
import { FormRolComponent } from '../form-rol/form-rol.component';

@Component({
  selector: 'app-lista-roles',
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
  templateUrl: './lista-roles.component.html',
  styleUrls: ['./lista-roles.component.scss']
})
export class ListaRolesComponent implements OnInit {
  roles: Rol[] = [];
  displayedColumns: string[] = ['id_rol', 'nombre_rol', 'acciones'];
  loading = false;

  constructor(
    private rolService: RolService,
    private dialog: MatDialog,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.cargarRoles();
  }

  cargarRoles(): void {
    this.loading = true;
    this.rolService.obtenerTodos().subscribe({
      next: (data) => {
        this.roles = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar roles:', error);
        this.loading = false;
      }
    });
  }

  abrirDialogoNuevo(): void {
    const dialogRef = this.dialog.open(FormRolComponent, {
      width: '500px',
      data: {}
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.crear(result);
      }
    });
  }

  abrirDialogoEditar(rol: Rol): void {
    const dialogRef = this.dialog.open(FormRolComponent, {
      width: '500px',
      data: { rol }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result && rol.id_rol) {
        this.actualizar(rol.id_rol, result);
      }
    });
  }

  crear(rol: Partial<Rol>): void {
    this.rolService.crear(rol).subscribe({
      next: () => {
        this.toastr.success('Rol creado exitosamente', 'Éxito');
        this.cargarRoles();
      },
      error: (error) => {
        console.error('Error al crear rol:', error);
      }
    });
  }

  actualizar(id: number, rol: Partial<Rol>): void {
    this.rolService.actualizar(id, rol).subscribe({
      next: () => {
        this.toastr.success('Rol actualizado exitosamente', 'Éxito');
        this.cargarRoles();
      },
      error: (error) => {
        console.error('Error al actualizar rol:', error);
      }
    });
  }

  confirmarEliminar(rol: Rol): void {
    Swal.fire({
      title: '¿Está seguro?',
      text: `¿Desea eliminar el rol "${rol.nombre_rol}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e74c3c',
      cancelButtonColor: '#95a5a6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed && rol.id_rol) {
        this.eliminar(rol.id_rol);
      }
    });
  }

  eliminar(id: number): void {
    this.rolService.eliminar(id).subscribe({
      next: () => {
        this.toastr.success('Rol eliminado exitosamente', 'Éxito');
        this.cargarRoles();
      },
      error: (error) => {
        console.error('Error al eliminar rol:', error);
      }
    });
  }
}
