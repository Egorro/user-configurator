import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserNameControlComponent } from './user-name-control.component';
import { UserNameValue } from './user-name.model';

describe('UserNameControlComponent', () => {
  let component: UserNameControlComponent;
  let fixture: ComponentFixture<UserNameControlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserNameControlComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UserNameControlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should write value to form', () => {
    const formValue: UserNameValue = {
      firstName: 'Антон',
      secondName: 'Петров',
    };

    component.writeValue(formValue);

    expect(component.nameForm.getRawValue()).toEqual({
      firstName: 'Антон',
      secondName: 'Петров',
    });
  });

  it('should reset form when value is null', () => {
    component.writeValue(null);

    expect(component.nameForm.getRawValue()).toEqual({
      firstName: '',
      secondName: '',
    });
  });

  it('should not call onChange when writeValue is called', () => {
    const onChange = jest.fn();

    component.registerOnChange(onChange);

    component.writeValue({
      firstName: 'Антон',
      secondName: 'Петров',
    });

    expect(onChange).not.toHaveBeenCalled();
  });

  it('should call onChange when form is changed', () => {
    const onChange = jest.fn();

    component.registerOnChange(onChange);

    component.nameForm.setValue({
      firstName: 'Антон',
      secondName: 'Петров',
    });

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith({
      firstName: 'Антон',
      secondName: 'Петров',
    });
  });

  it('should call onTouched when markAsTouched is changed', () => {
    const onTouched = jest.fn();

    component.registerOnTouched(onTouched);

    component.markAsTouched();

    expect(onTouched).toHaveBeenCalledTimes(1);
  });

  it('should disable form when setDisabledState(true) is called', () => {
    component.setDisabledState(true);

    expect(component.nameForm.disabled).toBe(true);
  });

  it('should enable form when setDisabledState(false) is called', () => {
    component.setDisabledState(true);
    component.setDisabledState(false);

    expect(component.nameForm.enabled).toBe(true);
  });

  it('should call onTouched when userName blur is called', () => {
    const onTouched = jest.fn();

    component.registerOnTouched(onTouched);

    const input = fixture.nativeElement.querySelector(
      '#userName',
    ) as HTMLInputElement;

    input.dispatchEvent(new Event('blur'));

    expect(onTouched).toHaveBeenCalledTimes(1);
  });

  it('should call onTouched when userSecondName blur is called', () => {
    const onTouched = jest.fn();

    component.registerOnTouched(onTouched);

    const input = fixture.nativeElement.querySelector(
      '#userSecondName',
    ) as HTMLInputElement;

    input.dispatchEvent(new Event('blur'));

    expect(onTouched).toHaveBeenCalledTimes(1);
  });

  it('should form update when user input text to userName control', () => {
    const input = fixture.nativeElement.querySelector(
      '#userName',
    ) as HTMLInputElement;
    input.value = 'Антон';
    input.dispatchEvent(new Event('input'));

    expect(component.nameForm.getRawValue()).toEqual({
      firstName: 'Антон',
      secondName: '',
    });
  });

  it('should form update when user input text to userSecondName control', () => {
    const input = fixture.nativeElement.querySelector(
      '#userSecondName',
    ) as HTMLInputElement;
    input.value = 'Леонидов';
    input.dispatchEvent(new Event('input'));

    expect(component.nameForm.getRawValue()).toEqual({
      firstName: '',
      secondName: 'Леонидов',
    });
  });

  it('should call onChange when user input userName', () => {
    const onChange = jest.fn();

    component.registerOnChange(onChange);

    const input = (fixture.nativeElement as HTMLElement).querySelector(
      '#userName',
    ) as HTMLInputElement;
    input.value = 'Вася';
    input.dispatchEvent(new Event('input'));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith({
      firstName: 'Вася',
      secondName: '',
    });
  });

  it('should disable first name input when setDisabledState(true) is called', () => {
    component.setDisabledState(true);

    const input = (fixture.nativeElement as HTMLElement).querySelector(
      '#userName',
    ) as HTMLInputElement;

    expect(input.disabled).toBe(true);
  });
});
