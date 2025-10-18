import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Categoria } from '../../../core/models/categoria.model';

@Component({
  selector: 'app-form-categoria',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './form-categoria.component.html',
  styleUrls: ['./form-categoria.component.scss']
})
export class FormCategoriaComponent {
  categoriaForm: FormGroup;
  isEditMode: boolean;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<FormCategoriaComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { categoria?: Categoria }
  ) {
    this.isEditMode = !!data?.categoria;

    this.categoriaForm = this.fb.group({
      nombre_categoria: [
        data?.categoria?.nombre_categoria || '',
        [Validators.required, Validators.minLength(3)]
      ]
    });
  }

  onSubmit(): void {
    if (this.categoriaForm.valid) {
      this.dialogRef.close(this.categoriaForm.value);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  getErrorMessage(): string {
    const control = this.categoriaForm.get('nombre_categoria');
    
    if (control?.hasError('required')) {
      return 'El nombre es requerido';
    }
    
    if (control?.hasError('minlength')) {
      return 'Mínimo 3 caracteres';
    }
    
    return '';
  }
}
