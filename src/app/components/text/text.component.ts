import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'text',
  imports: [],
  templateUrl: './text.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextComponent { }
