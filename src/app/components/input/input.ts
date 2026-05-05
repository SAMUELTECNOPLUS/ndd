import { AfterViewInit, Component, ElementRef, signal, ViewChild } from '@angular/core';
import { distinctUntilChanged, map,tap  } from 'rxjs/operators';
import { debounceTime, fromEvent,  } from 'rxjs';

@Component({
  selector: 'app-lect',
  imports: [],
  template: `
    <input
      #taskInput
      class="input is-small"
      type="text"
      placeholder="Add task"
    />
    <button #buttom class="button is-success is-dark" >ENVIAR</button>
  `
})
export class InputComponent implements AfterViewInit{
  almacen = signal<String[]>([])
  @ViewChild('taskInput') input! : ElementRef;


  ngAfterViewInit(): void {
    const input$ = fromEvent(this.input.nativeElement, 'input')

    input$.pipe(
      map((e: any) => e.target.value),
            debounceTime(500),
        distinctUntilChanged(),
        tap((b) => console.log(`Se introdujo la siguiente tarea ${b}`))   
    ).subscribe({
      next: (e: string) => {
        this.almacen.update(arr => [...arr, e])
      }
    })
  }



}