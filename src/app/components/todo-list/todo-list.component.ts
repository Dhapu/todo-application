import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Todo } from '../../models/todo.model';
import { TodoItemComponent } from '../todo-item/todo-item.component';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, TodoItemComponent],
  template: `
    <section class="panel">
      <div class="panel-top">
        <div>
          <h2>Tasks</h2>
          <p>{{ summary }}</p>
        </div>
      </div>

      <div class="empty-state" *ngIf="todos.length === 0; else todoCollection">
        <h3>No matching tasks</h3>
        <p>Add a new todo or adjust the current search and filter settings.</p>
      </div>

      <ng-template #todoCollection>
        <div class="todo-stack">
          <app-todo-item
            *ngFor="let todo of todos; trackBy: trackByTodoId; let index = index"
            [todo]="todo"
            [index]="index"
            (toggle)="toggle.emit($event)"
            (remove)="remove.emit($event)"
            (save)="save.emit($event)"
            (dragStart)="dragStart.emit($event)"
            (dragDrop)="dragDrop.emit($event)"
          ></app-todo-item>
        </div>
      </ng-template>
    </section>
  `,
  styles: [`
    .panel {
      padding: 1.3rem;
      border-radius: 1.35rem;
      background: var(--surface);
      border: 1px solid var(--border);
      box-shadow: var(--shadow);
      backdrop-filter: blur(18px);
      min-height: 20rem;
    }

    .panel-top h2 {
      margin: 0;
      font-size: 1.25rem;
    }

    .panel-top p {
      margin: 0.4rem 0 0;
      color: var(--muted);
    }

    .todo-stack {
      margin-top: 1rem;
      display: grid;
      gap: 0.9rem;
    }

    .empty-state {
      display: grid;
      place-items: center;
      min-height: 16rem;
      text-align: center;
      border: 1px dashed var(--border);
      border-radius: 1.15rem;
      margin-top: 1rem;
      color: var(--muted);
      padding: 1rem;
    }

    .empty-state h3 {
      margin-bottom: 0.3rem;
      color: var(--text);
    }
  `]
})
export class TodoListComponent {
  @Input({ required: true }) todos: Todo[] = [];
  @Input({ required: true }) summary = '';
  @Output() readonly toggle = new EventEmitter<number>();
  @Output() readonly remove = new EventEmitter<number>();
  @Output() readonly save = new EventEmitter<Todo>();
  @Output() readonly dragStart = new EventEmitter<number>();
  @Output() readonly dragDrop = new EventEmitter<number>();

  trackByTodoId(_index: number, todo: Todo): number {
    return todo.id;
  }
}
