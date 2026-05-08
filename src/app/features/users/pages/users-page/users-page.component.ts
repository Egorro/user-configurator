import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { UserStoreService } from '../../data-access/user-store.service';
import { User } from '../../data-access/user.model';
import { UsersListComponent } from '../../ui/users-list/users-list.component';

@Component({
  selector: 'app-users-page',
  imports: [UsersListComponent],
  templateUrl: './users-page.component.html',
  styleUrl: './users-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersPageComponent {
  private dataService = inject(UserStoreService);

  readonly users = this.dataService.users;

  editableUser = signal<User | null>(null);

  editUser(editableUser: User) {
    this.editableUser.set(editableUser);
  }

  closeEditor() {
    this.editableUser.set(null);
  }
}
