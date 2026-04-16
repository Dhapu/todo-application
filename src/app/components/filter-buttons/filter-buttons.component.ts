import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoFilter } from '../../models/todo.model';

@Component({
  selector: 'app-filter-buttons',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="panel controls">
      <div class="filters">
        <button
          *ngFor="let option of filterOptions"
          type="button"
          [class.active]="selectedFilter === option.value"
          (click)="filterChange.emit(option.value)"
        >
          {{ option.label }}
        </button>
      </div>

      <label class="search-box">
        <span>Search</span>
        <input
          type="search"
          name="searchTerm"
          [(ngModel)]="searchTermValue"
          (ngModelChange)="searchTermChange.emit(searchTermValue)"
          placeholder="Search todos..."
        >
      </label>
    </section>
  `,
  styles: [`
    .panel {
      padding: 1.2rem 1.3rem;
      border-radius: 1.35rem;
      background: var(--surface);
      border: 1px solid var(--border);
      box-shadow: var(--shadow);
      backdrop-filter: blur(18px);
    }

    .controls {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
      align-items: center;
    }

    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
    }

    button {
      border: 1px solid var(--border);
      background: transparent;
      color: var(--text);
      padding: 0.65rem 0.95rem;
      border-radius: 999px;
      cursor: pointer;
      transition: background 0.2s ease, transform 0.2s ease, border-color 0.2s ease;
    }

    button.active {
      background: var(--accent);
      border-color: var(--accent);
      color: white;
    }

    button:hover {
      transform: translateY(-1px);
      border-color: var(--accent);
    }

    .search-box {
      min-width: min(100%, 20rem);
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      color: var(--muted);
      font-weight: 600;
    }

    input {
      padding: 0.8rem 0.95rem;
      border-radius: 0.9rem;
      border: 1px solid var(--border);
      background: var(--surface-strong);
      color: var(--text);
    }

    @media (max-width: 760px) {
      .controls {
        flex-direction: column;
        align-items: stretch;
      }

      .search-box {
        min-width: 100%;
      }
    }
  `]
})
export class FilterButtonsComponent {
  @Input({ required: true }) selectedFilter: TodoFilter = 'all';
  @Input({ required: true }) searchTerm = '';
  @Output() readonly filterChange = new EventEmitter<TodoFilter>();
  @Output() readonly searchTermChange = new EventEmitter<string>();

  readonly filterOptions: { label: string; value: TodoFilter }[] = [
    { label: 'All', value: 'all' },
    { label: 'Completed', value: 'completed' },
    { label: 'Pending', value: 'pending' }
  ];

  get searchTermValue(): string {
    return this.searchTerm;
  }

  set searchTermValue(value: string) {
    this.searchTerm = value;
  }
}
