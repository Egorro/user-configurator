import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MyTabsComponent } from "../../ui/my-tabs/my-tabs.component";
import { Test1Component } from "../../ui/test1/test1.component";
import { Test2Component } from "../../ui/test2/test2.component";
import { Test3Component } from "../../ui/test3/test3.component";
import { MyTabComponent } from "../../ui/my-tab/my-tab.component";

@Component({
  selector: 'app-tabs-page',
  imports: [MyTabsComponent, Test1Component, Test2Component, Test3Component, MyTabComponent],
  templateUrl: './tabs-page.component.html',
  styleUrl: './tabs-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TabsPageComponent {

}
