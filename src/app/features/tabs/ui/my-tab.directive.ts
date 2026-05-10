import { Directive, inject, input, TemplateRef } from '@angular/core';

@Directive({
  selector: '[appMyTab]'
})
export class MyTabDirective {
  readonly template = inject(TemplateRef);
  readonly label = input.required<string>();

  constructor() { }

}
