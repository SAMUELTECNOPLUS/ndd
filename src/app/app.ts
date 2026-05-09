import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InputComponent } from './components/input/input';
import { ListadoComponent } from './components/listado/listado.component';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, InputComponent, ListadoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ndd');
}
