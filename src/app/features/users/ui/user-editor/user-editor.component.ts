import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { User, UserRole } from '../../data-access/user.model';
import { UserNameControlComponent } from '../user-name-control/user-name-control.component';
import { UserNameValue } from '../user-name-control/user-name.model';

@Component({
  selector: 'app-user-editor',
  imports: [ReactiveFormsModule, UserNameControlComponent],
  templateUrl: './user-editor.component.html',
  styleUrl: './user-editor.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserEditorComponent {
  readonly user = input.required<User>();
  readonly close = output<void>();

  private fb = inject(FormBuilder);

  readonly userForm = this.fb.nonNullable.group({
    userName: this.fb.nonNullable.control<UserNameValue>({
      firstName: '',
      secondName: '',
    }),
    age: this.fb.nonNullable.control(0),
    email: this.fb.nonNullable.control(''),
    role: this.fb.nonNullable.control<UserRole>('user'),
  });

  constructor() {
    effect(() => {
      this.userForm.patchValue(this.toUserFormValue(this.user()));
    });

    this.userForm.valueChanges.subscribe((form) => {
      if (form.role === 'manager') {
        this.userForm.controls.userName.disable({ emitEvent: false });
      } else {
        this.userForm.controls.userName.enable({ emitEvent: false });
      }
    });
  }

  save() {
    console.log('getRawValue', this.userForm.getRawValue());
  }

  private toUserFormValue(user: User) {
    return {
      userName: { firstName: user.name, secondName: user.secondName ?? '' },
      age: user.age,
      email: user.email,
      role: user.role,
    };
  }
}
