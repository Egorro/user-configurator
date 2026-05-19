import { TestBed } from '@angular/core/testing';

import { UserStoreService } from './user-store.service';
import { User } from './user.model';

describe('UserStoreService', () => {
  let service: UserStoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserStoreService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should update user by id', () => {
    const existingUser = service.users()[0];
    const usersCountBeforeUpdate = service.users().length;

    const updatedUser = {
      ...existingUser,
      name: 'Новое имя',
      age: 99,
    };

    service.updateUser(updatedUser);

    const result = service.users().find((user) => user.id === existingUser.id);

    expect(service.users()).toHaveLength(usersCountBeforeUpdate);
    expect(result).toEqual(updatedUser);
  });

  it('should not update user by unknown id', () => {
    const usersBeforeUpdate = [...service.users()];
    const unknownUser: User = {
      id: '55',
      name: 'Неизвестный',
      age: 50,
      email: '---',
      role: 'manager',
    };

    service.updateUser(unknownUser);

    expect(service.users()).toEqual(usersBeforeUpdate);
  });

  it('should return unique roles', () => {
    const roles = service.roles();

    expect(roles).toEqual(['admin', 'manager', 'user']);
  });
});
