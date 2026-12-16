import { Directive, forwardRef } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({
  selector: '[appPan]',
  providers: [{
    provide: NG_VALIDATORS,
    useExisting: forwardRef(() => PanValidatorDirective),
    multi: true
  }]
})
export class PanValidatorDirective implements Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    const rawValue = control.value;

    if (rawValue === null || rawValue === undefined || rawValue === '') {
      return null;
    }

    if (typeof rawValue !== 'string') {
      return { pan: true };
    }

    const value = rawValue.trim().toUpperCase();
    return /^[A-Z]{3}[ABCFGHLJPT][A-Z][0-9]{4}[A-Z]$/.test(value)
      ? null
      : { pan: true };
  }
}
