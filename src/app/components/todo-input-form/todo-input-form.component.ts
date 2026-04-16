import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoPriority } from '../../models/todo.model';

export interface TodoFormValue {
  title: string;
  priority: TodoPriority;
  dueDate: string;
}

@Component({
  selector: 'app-todo-input-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="panel">
      <div class="panel-heading">
        <div>
          <h2>Add a task</h2>
          <p>Capture what matters, then sort it by urgency and deadline.</p>
        </div>
      </div>

      <form class="todo-form" (ngSubmit)="submitTodo()">
        <label>
          <span>Task</span>
          <input
            type="text"
            name="title"
            [(ngModel)]="formValue.title"
            placeholder="Write a new todo..."
            maxlength="120"
            required
          >
        </label>

        <label>
          <span>Priority</span>
          <select name="priority" [(ngModel)]="formValue.priority">
            <option *ngFor="let option of priorities" [ngValue]="option">{{ option }}</option>
          </select>
        </label>

        <label>
          <span>Due date</span>
          <input type="date" name="dueDate" [(ngModel)]="formValue.dueDate">
        </label>

        <button type="submit">Add Todo</button>
      </form>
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
    }

    .panel-heading h2 {
      margin: 0;
      font-size: 1.3rem;
    }

    .panel-heading p {
      margin: 0.35rem 0 0;
      color: var(--muted);
    }

    .todo-form {
      margin-top: 1rem;
      display: grid;
      grid-template-columns: minmax(0, 2fr) 0.9fr 1fr auto;
      gap: 0.8rem;
    }

    label {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      font-weight: 600;
      color: var(--muted);
    }

    input,
    select {
      width: 100%;
      padding: 0.85rem 0.95rem;
      border-radius: 0.95rem;
      border: 1px solid var(--border);
      background: var(--surface-strong);
      color: var(--text);
      outline: none;
    }

    button {
      align-self: end;
      border: none;
      border-radius: 0.95rem;
      background: linear-gradient(135deg, var(--accent), var(--accent-strong));
      color: white;
      padding: 0.9rem 1.25rem;
      cursor: pointer;
      font-weight: 700;
      transition: transform 0.2s ease, filter 0.2s ease;
    }

    button:hover {
      transform: translateY(-1px);
      filter: saturate(1.05);
    }

    @media (max-width: 900px) {
      .todo-form {
        grid-template-columns: 1fr 1fr;
      }

      button {
        grid-column: 1 / -1;
      }
    }

    @media (max-width: 640px) {
      .todo-form {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class TodoInputFormComponent {
  @Output() readonly addTodo = new EventEmitter<TodoFormValue>();

  readonly priorities: TodoPriority[] = ['High', 'Medium', 'Low'];

  formValue: TodoFormValue = {
    title: '',
    priority: 'Medium',
    dueDate: ''
  };

  submitTodo(): void {
    const trimmedTitle = this.formValue.title.trim();

    if (!trimmedTitle) {
      return;
    }

    this.addTodo.emit({
      ...this.formValue,
      title: trimmedTitle
    });

    this.formValue = {
      title: '',
      priority: 'Medium',
      dueDate: ''
    };
  }
}
