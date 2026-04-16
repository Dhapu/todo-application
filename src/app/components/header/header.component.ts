import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="header-card">
      <div>
        <p class="eyebrow">Angular 21 Workspace</p>
        <h1>Todo Application</h1>
        <p class="subtitle">Plan your day with priorities, due dates, and a layout that feels good on any screen.</p>
      </div>

      <button type="button" class="theme-toggle" (click)="toggleTheme.emit()">
        {{ darkMode ? 'Switch to Light' : 'Switch to Dark' }}
      </button>
    </header>
  `,
  styles: [`
    .header-card {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
      align-items: center;
      padding: 1.4rem 1.5rem;
      background: var(--surface);
      border: 1px solid var(--border);
      box-shadow: var(--shadow);
      border-radius: 1.5rem;
      backdrop-filter: blur(18px);
    }

    .eyebrow {
      margin: 0 0 0.35rem;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: var(--accent);
      font-size: 0.78rem;
      font-weight: 700;
    }

    h1 {
      margin: 0;
      font-size: clamp(1.9rem, 4vw, 3rem);
    }

    .subtitle {
      margin: 0.5rem 0 0;
      max-width: 42rem;
      color: var(--muted);
    }

    .theme-toggle {
      border: 1px solid var(--border);
      background: var(--surface-strong);
      color: var(--text);
      border-radius: 999px;
      padding: 0.8rem 1.1rem;
      cursor: pointer;
      transition: transform 0.2s ease, border-color 0.2s ease;
      white-space: nowrap;
    }

    .theme-toggle:hover {
      transform: translateY(-1px);
      border-color: var(--accent);
    }

    @media (max-width: 700px) {
      .header-card {
        flex-direction: column;
        align-items: flex-start;
      }

      .theme-toggle {
        width: 100%;
      }
    }
  `]
})
export class HeaderComponent {
  @Input({ required: true }) darkMode = false;
  @Output() readonly toggleTheme = new EventEmitter<void>();
}
