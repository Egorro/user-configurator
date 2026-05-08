import { ChangeDetectionStrategy, Component, input, output, TemplateRef } from '@angular/core';
import { User } from '../../data-access/user.model';
import { NgTemplateOutlet } from '@angular/common';

export interface UserCardTemplateContext {
  $implicit: User,
  edit: (user: User) => void,
}

@Component({
  selector: 'app-users-list',
  imports: [NgTemplateOutlet],
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UsersListComponent {
  readonly users = input.required<User[]>();
  readonly userCardTemplate = input<TemplateRef<UserCardTemplateContext>>();
  readonly editUser = output<User>();
  readonly edit = (user: User) => this.editUser.emit(user);

}
