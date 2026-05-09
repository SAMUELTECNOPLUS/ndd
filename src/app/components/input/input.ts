import { AfterContentInit, AfterViewInit, Component, ElementRef, OnDestroy, OnInit, signal, ViewChild } from '@angular/core';
import { distinctUntilChanged, map, switchMap, tap } from 'rxjs/operators';
import { debounceTime, fromEvent, Subscription, EMPTY } from 'rxjs';
import { Store } from '@ngrx/store';
import { taskActions } from '../../core/state/actions';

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
export class InputComponent implements AfterViewInit, OnDestroy {
  @ViewChild('buttom') buttom!: ElementRef<HTMLButtonElement>;
  @ViewChild('taskInput') input!: ElementRef<HTMLInputElement>;


  constructor(private store: Store) { }
  private sub?: Subscription;


  ngAfterViewInit(): void {

    this.sub = fromEvent(
      this.buttom.nativeElement,
      'click'
    ).subscribe(() => {

      const value =
        this.input.nativeElement.value;

      if (value.trim()) {

        this.store.dispatch(
          taskActions.addTask({
            description: value
          })
        );

        this.limpiar();
      }

    });

  }



  limpiar() {
    this.input.nativeElement.value = '';
  }


  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }






}



