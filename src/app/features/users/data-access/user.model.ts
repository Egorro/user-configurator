export type UserRole = 'admin' | 'manager' | 'user';

export interface User {
  id: string;
  name: string;
  secondName?: string;
  age: number;
  email: string;
  role: UserRole;
}
