import {
  ChangeDetectionStrategy,
  Component,
  forwardRef,
  inject,
} from '@angular/core';
import {
  ControlValueAccessor,
  FormBuilder,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule,
} from '@angular/forms';
import { UserNameValue } from './user-name.model';

@Component({
  selector: 'app-user-name-control',
  imports: [ReactiveFormsModule],
  templateUrl: './user-name-control.component.html',
  styleUrl: './user-name-control.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => UserNameControlComponent),
      multi: true,
    },
  ],
})
export class UserNameControlComponent implements ControlValueAccessor {
  private readonly fb = inject(FormBuilder);

  readonly nameForm = this.fb.nonNullable.group({
    firstName: this.fb.nonNullable.control(''),
    secondName: this.fb.nonNullable.control(''),
  });

  private onChange: (value: UserNameValue) => void = () => {};
  private onTouched: () => void = () => {};

  constructor() {
    this.nameForm.valueChanges.subscribe((value) => {
      this.onChange({
        firstName: value.firstName ?? '',
        secondName: value.secondName ?? '',
      });
    });
  }

  writeValue(value: UserNameValue | null): void {
    this.nameForm.setValue(
      value ?? {
        firstName: '',
        secondName: '',
      },
      { emitEvent: false }
    );
  }

  registerOnChange(fn: (value: UserNameValue) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    if (isDisabled) {
      this.nameForm.disable({ emitEvent: false });
    } else {
      this.nameForm.enable({ emitEvent: false });
    }
  }

  markAsTouched() {
    this.onTouched();
  }
}
