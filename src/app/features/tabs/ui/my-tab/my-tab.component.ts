import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-my-tab',
  imports: [],
  templateUrl: './my-tab.component.html',
  styleUrl: './my-tab.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MyTabComponent {
  readonly label = input.required<string>();
  readonly active = signal(false);

}
