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
import { CategoriaService } from '../../../core/services/categoria.service';
import { Categoria } from '../../../core/models/categoria.model';
import { FormCategoriaComponent } from '../form-categoria/form-categoria.component';

@Component({
  selector: 'app-lista-categorias',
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
  templateUrl: './lista-categorias.component.html',
  styleUrls: ['./lista-categorias.component.scss']
})
export class ListaCategoriasComponent implements OnInit {
  categorias: Categoria[] = [];
  displayedColumns: string[] = ['id_categoria', 'nombre_categoria', 'acciones'];
  loading = false;

  constructor(
    private categoriaService: CategoriaService,
    private dialog: MatDialog,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.cargarCategorias();
  }

  cargarCategorias(): void {
    this.loading = true;
    this.categoriaService.obtenerTodas().subscribe({
      next: (data) => {
        this.categorias = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar categorías:', error);
        this.loading = false;
      }
    });
  }

  abrirDialogoNuevo(): void {
    const dialogRef = this.dialog.open(FormCategoriaComponent, {
      width: '500px',
      data: {}
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.crear(result);
      }
    });
  }

  abrirDialogoEditar(categoria: Categoria): void {
    const dialogRef = this.dialog.open(FormCategoriaComponent, {
      width: '500px',
      data: { categoria }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result && categoria.id_categoria) {
        this.actualizar(categoria.id_categoria, result);
      }
    });
  }

  crear(categoria: Partial<Categoria>): void {
    this.categoriaService.crear(categoria).subscribe({
      next: () => {
        this.toastr.success('Categoría creada exitosamente', 'Éxito');
        this.cargarCategorias();
      },
      error: (error) => {
        console.error('Error al crear categoría:', error);
      }
    });
  }

  actualizar(id: number, categoria: Partial<Categoria>): void {
    this.categoriaService.actualizar(id, categoria).subscribe({
      next: () => {
        this.toastr.success('Categoría actualizada exitosamente', 'Éxito');
        this.cargarCategorias();
      },
      error: (error) => {
        console.error('Error al actualizar categoría:', error);
      }
    });
  }

  confirmarEliminar(categoria: Categoria): void {
    Swal.fire({
      title: '¿Está seguro?',
      text: `¿Desea eliminar la categoría "${categoria.nombre_categoria}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e74c3c',
      cancelButtonColor: '#95a5a6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed && categoria.id_categoria) {
        this.eliminar(categoria.id_categoria);
      }
    });
  }

  eliminar(id: number): void {
    this.categoriaService.eliminar(id).subscribe({
      next: () => {
        this.toastr.success('Categoría eliminada exitosamente', 'Éxito');
        this.cargarCategorias();
      },
      error: (error) => {
        console.error('Error al eliminar categoría:', error);
      }
    });
  }
}
