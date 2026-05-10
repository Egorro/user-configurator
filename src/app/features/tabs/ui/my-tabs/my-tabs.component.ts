import {
  AfterContentInit,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  effect,
  signal,
} from '@angular/core';
import { MyTabDirective } from '../my-tab.directive';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-my-tabs',
  imports: [CommonModule],
  templateUrl: './my-tabs.component.html',
  styleUrl: './my-tabs.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MyTabsComponent implements AfterContentInit {
  readonly tabs = contentChildren(MyTabDirective);
  readonly currentTabIndex = signal(0);
  readonly currenTabTemplate = computed(() => this.tabs()[this.currentTabIndex()]?.template);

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
    this.currentTabIndex.set(index);
  }
}
