import { FormControl } from '@angular/forms';
import { AadhaarValidatorDirective } from './Aadhaar.directive';
import { PanValidatorDirective } from './Pan.directive';

describe('identity validator directives', () => {
  const aadhaarValidator = new AadhaarValidatorDirective();
  const panValidator = new PanValidatorDirective();

  it('accepts a 12-digit Aadhaar number with a valid Verhoeff checksum', () => {
    expect(aadhaarValidator.validate(new FormControl('234567890124'))).toBeNull();
  });

  it('rejects Aadhaar values with an invalid format or checksum', () => {
    expect(aadhaarValidator.validate(new FormControl('123456789012'))).toEqual({ aadhaar: true });
    expect(aadhaarValidator.validate(new FormControl('234567890123'))).toEqual({ aadhaar: true });
  });

  it('accepts PAN values case-insensitively when the structure is valid', () => {
    expect(panValidator.validate(new FormControl('abcpd1234f'))).toBeNull();
  });

  it('rejects PAN values with an invalid structure or holder category', () => {
    expect(panValidator.validate(new FormControl('ABCDE1234F'))).toEqual({ pan: true });
    expect(panValidator.validate(new FormControl('ABCPD123F'))).toEqual({ pan: true });
  });
});
