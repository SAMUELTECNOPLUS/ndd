import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TextComponent } from './text/text.component';
import { InputComponent } from './input/input';

@Component({
  selector: 'components',
  imports: [
  TextComponent,InputComponent
  ],
  templateUrl: './components.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Components { 

items= signal([])


addItems(c: string ){
  this.items.update(u => u)
}
  
}
