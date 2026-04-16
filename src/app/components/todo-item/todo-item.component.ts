import { CommonModule, DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todo, TodoPriority } from '../../models/todo.model';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe],
  template: `
    <article
      class="todo-card"
      [class.completed]="todo.completed"
      [draggable]="true"
      (dragstart)="dragStart.emit(index)"
      (dragover)="dragOver($event)"
      (drop)="dragDrop.emit(index)"
    >
      <div class="todo-main">
        <label class="checkbox">
          <input type="checkbox" [checked]="todo.completed" (change)="toggle.emit(todo.id)">
          <span></span>
        </label>

        <div class="todo-content" *ngIf="!isEditing; else editForm">
          <div class="title-row">
            <h3>{{ todo.title }}</h3>
            <span
              class="priority"
              [class.high]="todo.priority === 'High'"
              [class.medium]="todo.priority === 'Medium'"
              [class.low]="todo.priority === 'Low'"
            >
              {{ todo.priority }}
            </span>
          </div>

          <div class="meta-row">
            <span>{{ todo.completed ? 'Completed' : 'Pending' }}</span>
            <span *ngIf="todo.dueDate">Due {{ todo.dueDate | date: 'mediumDate' }}</span>
          </div>
        </div>
      </div>

      <div class="actions" *ngIf="!isEditing">
        <button type="button" (click)="startEditing()">Edit</button>
        <button type="button" class="delete" (click)="remove.emit(todo.id)">Delete</button>
      </div>

      <ng-template #editForm>
        <form class="edit-form" (ngSubmit)="saveEdit()">
          <input type="text" name="title-{{ todo.id }}" [(ngModel)]="editableTodo.title" required maxlength="120">
          <select name="priority-{{ todo.id }}" [(ngModel)]="editableTodo.priority">
            <option *ngFor="let option of priorities" [ngValue]="option">{{ option }}</option>
          </select>
          <input type="date" name="dueDate-{{ todo.id }}" [(ngModel)]="editableTodo.dueDate">
          <div class="edit-actions">
            <button type="submit">Save</button>
            <button type="button" class="ghost" (click)="cancelEditing()">Cancel</button>
          </div>
        </form>
      </ng-template>
    </article>
  `,
  styles: [`
    .todo-card {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 1rem;
      padding: 1.1rem 1.15rem;
      border-radius: 1.15rem;
      background: var(--surface);
      border: 1px solid var(--border);
      transition: transform 0.2s ease, border-color 0.2s ease, opacity 0.2s ease;
    }

    .todo-card:hover {
      transform: translateY(-2px);
      border-color: rgba(217, 108, 63, 0.45);
    }

    .todo-card.completed {
      opacity: 0.78;
    }

    .todo-main {
      display: flex;
      gap: 0.9rem;
      align-items: flex-start;
    }

    .checkbox {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-top: 0.15rem;
    }

    .checkbox input {
      position: absolute;
      opacity: 0;
      inset: 0;
      cursor: pointer;
    }

    .checkbox span {
      width: 1.2rem;
      height: 1.2rem;
      border-radius: 50%;
      border: 2px solid var(--accent);
      display: inline-block;
      background: transparent;
    }

    .checkbox input:checked + span {
      background: linear-gradient(135deg, var(--success), var(--accent));
      border-color: transparent;
    }

    .todo-content {
      min-width: 0;
    }

    .title-row {
      display: flex;
      gap: 0.75rem;
      align-items: center;
      flex-wrap: wrap;
    }

    h3 {
      margin: 0;
      font-size: 1.05rem;
      word-break: break-word;
      text-decoration: none;
    }

    .completed h3 {
      text-decoration: line-through;
    }

    .meta-row {
      display: flex;
      gap: 0.85rem;
      flex-wrap: wrap;
      margin-top: 0.5rem;
      color: var(--muted);
      font-size: 0.92rem;
    }

    .priority {
      padding: 0.3rem 0.6rem;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 700;
    }

    .priority.high {
      background: rgba(207, 63, 79, 0.14);
      color: var(--danger);
    }

    .priority.medium {
      background: rgba(217, 119, 6, 0.14);
      color: var(--warning);
    }

    .priority.low {
      background: rgba(43, 138, 90, 0.14);
      color: var(--success);
    }

    .actions,
    .edit-actions {
      display: flex;
      gap: 0.6rem;
      align-items: center;
    }

    .actions button,
    .edit-actions button {
      border: 1px solid var(--border);
      background: var(--surface-strong);
      color: var(--text);
      border-radius: 0.8rem;
      padding: 0.7rem 0.95rem;
      cursor: pointer;
    }

    .actions .delete {
      color: var(--danger);
    }

    .ghost {
      background: transparent;
    }

    .edit-form {
      grid-column: 1 / -1;
      display: grid;
      grid-template-columns: minmax(0, 1.8fr) 0.9fr 1fr auto;
      gap: 0.7rem;
      margin-top: 0.4rem;
    }

    .edit-form input,
    .edit-form select {
      padding: 0.8rem 0.9rem;
      border-radius: 0.9rem;
      border: 1px solid var(--border);
      background: var(--surface-strong);
      color: var(--text);
    }

    @media (max-width: 900px) {
      .todo-card {
        grid-template-columns: 1fr;
      }

      .actions {
        justify-content: flex-end;
      }

      .edit-form {
        grid-template-columns: 1fr 1fr;
      }

      .edit-actions {
        grid-column: 1 / -1;
      }
    }

    @media (max-width: 640px) {
      .edit-form {
        grid-template-columns: 1fr;
      }

      .actions {
        justify-content: stretch;
      }

      .actions button {
        flex: 1;
      }
    }
  `]
})
export class TodoItemComponent {
  @Input({ required: true }) todo!: Todo;
  @Input({ required: true }) index = 0;
  @Output() readonly toggle = new EventEmitter<number>();
  @Output() readonly remove = new EventEmitter<number>();
  @Output() readonly save = new EventEmitter<Todo>();
  @Output() readonly dragStart = new EventEmitter<number>();
  @Output() readonly dragDrop = new EventEmitter<number>();

  readonly priorities: TodoPriority[] = ['High', 'Medium', 'Low'];

  isEditing = false;
  editableTodo!: Todo;

  startEditing(): void {
    this.editableTodo = { ...this.todo };
    this.isEditing = true;
  }

  cancelEditing(): void {
    this.isEditing = false;
  }

  saveEdit(): void {
    const trimmedTitle = this.editableTodo.title.trim();

    if (!trimmedTitle) {
      return;
    }

    this.save.emit({
      ...this.editableTodo,
      title: trimmedTitle
    });
    this.isEditing = false;
  }

  dragOver(event: DragEvent): void {
    event.preventDefault();
  }
}
