import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserEditorComponent } from './user-editor.component';
import { User } from '../../data-access/user.model';

const USER: User = {
  id: '1',
  name: 'Анна',
  secondName: 'Смирнова',
  age: 28,
  email: 'anna.smirnova@example.com',
  role: 'admin',
};

describe('UserEditorComponent', () => {
  let component: UserEditorComponent;
  let fixture: ComponentFixture<UserEditorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserEditorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserEditorComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('user', USER);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
