import {
  AfterContentInit,
  ChangeDetectionStrategy,
  Component,
  contentChildren,
  effect,
  signal,
} from '@angular/core';
import { MyTabComponent } from '../my-tab/my-tab.component';

@Component({
  selector: 'app-my-tabs',
  imports: [],
  templateUrl: './my-tabs.component.html',
  styleUrl: './my-tabs.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MyTabsComponent implements AfterContentInit {
  readonly tabs = contentChildren(MyTabComponent);
  readonly current = signal(0);

  constructor() {
    effect(() => {
      console.log('tabs', this.tabs());
    });
  }

  ngAfterContentInit(): void {
    this.activateTab(0);
  }

  selectTab(event: Event, tabIndex: number) {
    event.preventDefault();
    this.activateTab(tabIndex);
  }

  private activateTab(index: number) {
    this.current.set(index);

    this.tabs().forEach((tab, i) => {
      tab.active.set(i === index);
    });
  }
}
