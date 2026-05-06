import { Component } from '@angular/core';
import { FormArray, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-bsa-form',
  standalone: false,
  template: '<div></div>',
})
export abstract class BsaFormComponent {

  formulario!: FormGroup;

  constructor() {}

  abstract submit(): void;

  onSubmit() {
    if(this.formulario.valid) {
      this.submit();
    } else {
      console.log('formulario inválido');
      this.verificaValidacoesForm(this.formulario)
    }
  }

  verificaValidacoesForm(formGroup: FormGroup | FormArray) {
    Object.keys(formGroup.controls).forEach(campo => {
      console.log(campo);
      const controle = formGroup.get(campo);
      controle?.markAsDirty();
      controle?.markAsTouched();
      if (controle instanceof FormGroup || controle instanceof FormArray) {
        this.verificaValidacoesForm(controle);
      }
    })
  }

  resetar() {
    this.formulario.reset()
  }

   verificaValidTouched(campo: string): boolean {
    return this.formulario.get(campo)?.invalid && this.formulario.get(campo)?.touched || false
  }

    verificaRequired(campo: string): boolean {
    return this.formulario.get('campo')?.hasError('required') && this.formulario.get('campo')?.touched || false
  }

    verificaEmailInvalido() {
    let campoEmail = this.formulario.get('emailInput')
    if (campoEmail?.errors) {
      return campoEmail.errors['email'] && campoEmail.touched
    }
  }

    aplicaCssErro(campo: string) {
    return {
      'has-error': this.verificaValidTouched(campo),
      'has-feeback': this.verificaValidTouched(campo)
    }
  }
}
