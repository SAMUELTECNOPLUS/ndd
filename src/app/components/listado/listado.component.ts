import { Component, OnDestroy } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectTasks } from '../../core/state/selectors';
import { taskActions } from '../../core/state/actions'; // 👈 faltaba este import
import { AsyncPipe } from '@angular/common';
import { Subscription } from 'rxjs';

@Component({
  selector: 'listado',
  imports: [AsyncPipe],
  template: `
    <section style="max-width: 600px; margin: 0 auto; padding: 1.5rem 1rem;">

      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.25rem;">
        <span class="has-text-grey is-size-7">{{ (tasks$ | async)?.length }} tareas pendientes</span>
        <button class="button is-small is-light">
          <span class="icon"><i class="ti ti-trash"></i></span>
          <span>Limpiar todo</span>
        </button>
      </div>

      @for (t of (tasks$ | async); track t.id; let i = $index) {
        <div class="task-card">
          <div class="task-num">{{ i + 1 }}</div>
          <p class="task-desc">{{ t.description }}</p>
          <button class="task-del" (click)="delete(t.id)" aria-label="Eliminar tarea">
            <i class="ti ti-x"></i>
          </button>
        </div>
      } @empty {
        <div class="empty-state">
          <i class="ti ti-clipboard-list"></i>
          <p>No hay tareas aún</p>
        </div>
      }

    </section>
  `
})
export class ListadoComponent implements OnDestroy {

  tasks$;
  private sub: Subscription;

  constructor(private store: Store) {
    this.tasks$ = this.store.select(selectTasks);
    this.sub = this.tasks$.subscribe(e => console.log(e));
  }

  delete(id: number) {
    this.store.dispatch(taskActions.deleteTask({ id }));
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}