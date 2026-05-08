import { User } from "./user.model";

export const USERS_MOCK: User[] = [
  {
    id: '1',
    name: 'Анна Смирнова',
    age: 28,
    email: 'anna.smirnova@example.com',
    role: 'admin',
  },
  {
    id: '2',
    name: 'Иван Петров',
    age: 34,
    email: 'ivan.petrov@example.com',
    role: 'manager',
  },
  {
    id: '3',
    name: 'Мария Кузнецова',
    age: 25,
    email: 'maria.kuznetsova@example.com',
    role: 'user',
  },
  {
    id: '4',
    name: 'Дмитрий Волков',
    age: 41,
    email: 'dmitry.volkov@example.com',
    role: 'manager',
  },
  {
    id: '5',
    name: 'Елена Орлова',
    age: 30,
    email: 'elena.orlova@example.com',
    role: 'user',
  },
];
