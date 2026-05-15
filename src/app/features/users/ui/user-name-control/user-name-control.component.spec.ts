import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserNameControlComponent } from './user-name-control.component';

describe('UserNameControlComponent', () => {
  let component: UserNameControlComponent;
  let fixture: ComponentFixture<UserNameControlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserNameControlComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserNameControlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
