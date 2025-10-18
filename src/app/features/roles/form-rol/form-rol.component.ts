import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Rol } from '../../../core/models/rol.model';

@Component({
  selector: 'app-form-rol',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './form-rol.component.html',
  styleUrls: ['./form-rol.component.scss']
})
export class FormRolComponent {
  rolForm: FormGroup;
  isEditMode: boolean;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<FormRolComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { rol?: Rol }
  ) {
    this.isEditMode = !!data?.rol;

    this.rolForm = this.fb.group({
      nombre_rol: [
        data?.rol?.nombre_rol || '',
        [Validators.required, Validators.minLength(3)]
      ]
    });
  }

  onSubmit(): void {
    if (this.rolForm.valid) {
      this.dialogRef.close(this.rolForm.value);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  getErrorMessage(): string {
    const control = this.rolForm.get('nombre_rol');
    
    if (control?.hasError('required')) {
      return 'El nombre es requerido';
    }
    
    if (control?.hasError('minlength')) {
      return 'Mínimo 3 caracteres';
    }
    
    return '';
  }
}
