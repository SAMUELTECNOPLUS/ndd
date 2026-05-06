import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { InputComponent } from './input/input';

@Component({
  selector: 'components',
  imports: [
    InputComponent
  ],
  templateUrl: './components.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Components {

  items = signal([])


  addItems(c: string) {
    this.items.update(u => u)
  }

}
