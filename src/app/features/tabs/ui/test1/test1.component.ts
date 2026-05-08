import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-test1',
  imports: [],
  templateUrl: './test1.component.html',
  styleUrl: './test1.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Test1Component {

}
