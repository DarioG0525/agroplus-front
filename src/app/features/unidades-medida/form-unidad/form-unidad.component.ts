import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { UnidadMedida } from '../../../core/models/unidad-medida.model';

@Component({
  selector: 'app-form-unidad',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './form-unidad.component.html',
  styleUrls: ['./form-unidad.component.scss']
})
export class FormUnidadComponent {
  unidadForm: FormGroup;
  isEditMode: boolean;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<FormUnidadComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { unidad?: UnidadMedida }
  ) {
    this.isEditMode = !!data?.unidad;

    this.unidadForm = this.fb.group({
      nombre_unidad_medida: [
        data?.unidad?.nombre_unidad_medida || '',
        [Validators.required, Validators.minLength(3)]
      ],
      abreviatura: [
        data?.unidad?.abreviatura || '',
        [Validators.required, Validators.maxLength(5)]
      ]
    });
  }

  onSubmit(): void {
    if (this.unidadForm.valid) {
      this.dialogRef.close(this.unidadForm.value);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  getErrorMessage(field: string): string {
    const control = this.unidadForm.get(field);
    
    if (control?.hasError('required')) {
      return 'Este campo es requerido';
    }
    
    if (control?.hasError('minlength')) {
      return 'Mínimo 3 caracteres';
    }

    if (control?.hasError('maxlength')) {
      return 'Máximo 5 caracteres';
    }
    
    return '';
  }
}
