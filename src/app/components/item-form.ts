import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { CommonModule } from '@angular/common';

export interface Item {
  nombre: string;
  descripcion: string;
  votosPos: number;
  votosNeg: number;
}

@Component({
  selector: 'item-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './item-form.html',
  styleUrls: ['./item-form.css']
})
export class ItemForm {
  @Output() itemCreado = new EventEmitter<Item>();

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['', [Validators.required, this.minLengthParam(5)]]
    });
  }

  minLengthParam(min: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      return control.value && control.value.length < min
        ? { minLengthParam: { requiredLength: min } }
        : null;
    };
  }

  agregarItem() {
    if (this.form.valid) {
      this.itemCreado.emit({ ...this.form.value, votosPos: 0, votosNeg: 0 });
      this.form.reset();
    }
  }

  hasError(controlName: string, errorName: string) {
    const control = this.form.get(controlName);
    return control?.hasError(errorName) && control.touched;
  }
}


