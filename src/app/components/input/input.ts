import { AfterViewInit, Component, ElementRef, signal, ViewChild } from '@angular/core';
import { distinctUntilChanged, map, tap } from 'rxjs/operators';
import { debounceTime, fromEvent, } from 'rxjs';

@Component({
  selector: 'app-lect',
  imports: [],
  template: `
    <section class="section">
      <div class="container">
        <h1 class="title is-4">My Todo List</h1>
        
        <div class="field has-addons">
          <div class="control is-expanded">
            <input
              #taskInput
              class="input is-primary"
              type="text"
              placeholder="Escribe una tarea..."
            />
          </div>
          <div class="control">
            <button #buttom class="button is-success is-dark">
              <strong>ENVIAR</strong>
            </button>
          </div>
        </div>

      </div>
    </section>
  `
})
export class InputComponent implements AfterViewInit {
  almacen = signal<String[]>([])
  @ViewChild('taskInput') input!: ElementRef;


  ngAfterViewInit(): void {
    const input$ = fromEvent(this.input.nativeElement, 'input')

    input$.pipe(
      map((e: any) => e.target.value),
      debounceTime(1500),
      distinctUntilChanged(),
      tap((b) => console.log(`Se introdujo la siguiente tarea ${b}`))
    ).subscribe({
      next: (e: string) => {
        this.almacen.update(arr => [...arr, e])
      },
      complete: () => console.log('Se Mando correctamete la informacion')
    })
  }



}