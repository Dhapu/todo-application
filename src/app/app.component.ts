import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { FilterButtonsComponent } from './components/filter-buttons/filter-buttons.component';
import { HeaderComponent } from './components/header/header.component';
import { TodoInputFormComponent, TodoFormValue } from './components/todo-input-form/todo-input-form.component';
import { TodoListComponent } from './components/todo-list/todo-list.component';
import { Todo, TodoFilter } from './models/todo.model';
import { TodoService } from './services/todo.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    TodoInputFormComponent,
    FilterButtonsComponent,
    TodoListComponent
  ],
  template: `
    <main class="app-shell">
      <app-header [darkMode]="darkMode" (toggleTheme)="toggleTheme()"></app-header>

      <section class="dashboard-grid">
        <app-todo-input-form (addTodo)="handleAddTodo($event)"></app-todo-input-form>

        <section class="stats-panel">
          <article class="stat-card">
            <span class="stat-label">Total</span>
            <strong>{{ todos.length }}</strong>
          </article>
          <article class="stat-card">
            <span class="stat-label">Completed</span>
            <strong>{{ completedCount }}</strong>
          </article>
          <article class="stat-card">
            <span class="stat-label">Pending</span>
            <strong>{{ pendingCount }}</strong>
          </article>
        </section>
      </section>

      <app-filter-buttons
        [selectedFilter]="selectedFilter"
        [searchTerm]="searchTerm"
        (filterChange)="handleFilterChange($event)"
        (searchTermChange)="handleSearchTermChange($event)"
      ></app-filter-buttons>

      <app-todo-list
        [todos]="filteredTodos"
        [summary]="summaryText"
        (toggle)="todoService.toggleTodo($event)"
        (remove)="todoService.deleteTodo($event)"
        (save)="todoService.updateTodo($event)"
        (dragStart)="dragStartIndex = $event"
        (dragDrop)="handleDrop($event)"
      ></app-todo-list>
    </main>
  `,
  styles: [`
    .app-shell {
      max-width: 1100px;
      margin: 0 auto;
      padding: 1.25rem;
      display: grid;
      gap: 1.2rem;
    }

    .dashboard-grid {
      display: grid;
      grid-template-columns: minmax(0, 2.1fr) minmax(16rem, 0.9fr);
      gap: 1.2rem;
      align-items: start;
    }

    .stats-panel {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1rem;
    }

    .stat-card {
      padding: 1.25rem;
      border-radius: 1.35rem;
      background: var(--surface);
      border: 1px solid var(--border);
      box-shadow: var(--shadow);
      backdrop-filter: blur(18px);
      min-height: 7rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .stat-card strong {
      font-size: 2rem;
    }

    .stat-label {
      color: var(--muted);
      text-transform: uppercase;
      letter-spacing: 0.08em;
      font-size: 0.82rem;
      font-weight: 700;
    }

    @media (max-width: 960px) {
      .dashboard-grid {
        grid-template-columns: 1fr;
      }

      .stats-panel {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    @media (max-width: 640px) {
      .app-shell {
        padding: 1rem;
      }

      .stats-panel {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AppComponent implements OnInit {
  readonly themeStorageKey = 'angular-todo-theme';

  todos: Todo[] = [];
  filteredTodos: Todo[] = [];
  selectedFilter: TodoFilter = 'all';
  searchTerm = '';
  darkMode = false;
  dragStartIndex: number | null = null;

  constructor(
    readonly todoService: TodoService,
    @Inject(DOCUMENT) private readonly document: Document
  ) {}

  ngOnInit(): void {
    this.darkMode = localStorage.getItem(this.themeStorageKey) === 'dark';
    this.applyTheme();

    this.todoService.todos$.subscribe((todos) => {
      this.todos = todos;
      this.applyFilters();
    });
  }

  get completedCount(): number {
    return this.todos.filter((todo) => todo.completed).length;
  }

  get pendingCount(): number {
    return this.todos.length - this.completedCount;
  }

  get summaryText(): string {
    if (this.filteredTodos.length === 0) {
      return 'No tasks match the current view.';
    }

    return `${this.filteredTodos.length} task${this.filteredTodos.length === 1 ? '' : 's'} shown. Drag and drop to reorder.`;
  }

  handleAddTodo(formValue: TodoFormValue): void {
    this.todoService.addTodo({
      title: formValue.title,
      completed: false,
      priority: formValue.priority,
      dueDate: formValue.dueDate
    });
  }

  handleFilterChange(filter: TodoFilter): void {
    this.selectedFilter = filter;
    this.applyFilters();
  }

  handleSearchTermChange(searchTerm: string): void {
    this.searchTerm = searchTerm;
    this.applyFilters();
  }

  handleDrop(dropIndex: number): void {
    if (this.dragStartIndex === null || this.dragStartIndex === dropIndex) {
      return;
    }

    // Dragging can happen inside a filtered view, so we map back to the source list before saving order.
    const sourceTodo = this.filteredTodos[this.dragStartIndex];
    const targetTodo = this.filteredTodos[dropIndex];

    if (!sourceTodo || !targetTodo) {
      this.dragStartIndex = null;
      return;
    }

    const sourceIndex = this.todos.findIndex((todo) => todo.id === sourceTodo.id);
    const targetIndex = this.todos.findIndex((todo) => todo.id === targetTodo.id);

    if (sourceIndex >= 0 && targetIndex >= 0) {
      this.todoService.reorderTodos(sourceIndex, targetIndex);
    }

    this.dragStartIndex = null;
  }

  toggleTheme(): void {
    this.darkMode = !this.darkMode;
    localStorage.setItem(this.themeStorageKey, this.darkMode ? 'dark' : 'light');
    this.applyTheme();
  }

  private applyFilters(): void {
    const normalizedSearch = this.searchTerm.trim().toLowerCase();

    this.filteredTodos = this.todos.filter((todo) => {
      const matchesFilter =
        this.selectedFilter === 'all' ||
        (this.selectedFilter === 'completed' && todo.completed) ||
        (this.selectedFilter === 'pending' && !todo.completed);

      const matchesSearch =
        !normalizedSearch ||
        todo.title.toLowerCase().includes(normalizedSearch) ||
        todo.priority.toLowerCase().includes(normalizedSearch) ||
        todo.dueDate.toLowerCase().includes(normalizedSearch);

      return matchesFilter && matchesSearch;
    });
  }

  private applyTheme(): void {
    this.document.body.classList.toggle('dark-theme', this.darkMode);
  }
}
