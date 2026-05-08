import { computed, Injectable, signal } from '@angular/core';
import { User } from './user.model';
import { USERS_MOCK } from './users.mock';

@Injectable({
  providedIn: 'root',
})
export class UserStoreService {
  private readonly usersState = signal<User[]>(USERS_MOCK);
  readonly users = this.usersState.asReadonly();
  readonly roles = computed(() => {
    return Array.from(new Set(this.users().map((user) => user.role)));
  });

  constructor() {}

  updateUser(updatedUser: User): void {
    this.usersState.update((users) =>
      users.map((user) => {
        return user.id === updatedUser.id ? updatedUser : user;
      }),
    );
  }
}
