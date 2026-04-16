import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Todo } from '../models/todo.model';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private readonly storageKey = 'angular-todo-items';
  // The BehaviorSubject keeps the UI reactive while LocalStorage handles persistence.
  private readonly todosSubject = new BehaviorSubject<Todo[]>(this.loadTodos());
  readonly todos$ = this.todosSubject.asObservable();

  addTodo(todo: Omit<Todo, 'id' | 'order'>): void {
    const currentTodos = this.todosSubject.getValue();
    const nextTodo: Todo = {
      ...todo,
      id: Date.now(),
      order: currentTodos.length
    };

    this.updateTodos([...currentTodos, nextTodo]);
  }

  updateTodo(updatedTodo: Todo): void {
    const nextTodos = this.todosSubject.getValue().map((todo) =>
      todo.id === updatedTodo.id ? { ...updatedTodo } : todo
    );

    this.updateTodos(nextTodos);
  }

  toggleTodo(id: number): void {
    const nextTodos = this.todosSubject.getValue().map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );

    this.updateTodos(nextTodos);
  }

  deleteTodo(id: number): void {
    const nextTodos = this.todosSubject
      .getValue()
      .filter((todo) => todo.id !== id)
      .map((todo, index) => ({ ...todo, order: index }));

    this.updateTodos(nextTodos);
  }

  reorderTodos(previousIndex: number, currentIndex: number): void {
    const todos = [...this.todosSubject.getValue()];
    const [movedTodo] = todos.splice(previousIndex, 1);

    if (!movedTodo) {
      return;
    }

    todos.splice(currentIndex, 0, movedTodo);
    const normalized = todos.map((todo, index) => ({ ...todo, order: index }));
    this.updateTodos(normalized);
  }

  private updateTodos(todos: Todo[]): void {
    const normalized = [...todos].sort((left, right) => left.order - right.order);
    this.todosSubject.next(normalized);
    localStorage.setItem(this.storageKey, JSON.stringify(normalized));
  }

  private loadTodos(): Todo[] {
    const storedTodos = localStorage.getItem(this.storageKey);

    if (!storedTodos) {
      return [];
    }

    try {
      const parsedTodos = JSON.parse(storedTodos) as Todo[];
      // Older saved items may not have an explicit order, so we normalize them on read.
      return parsedTodos.map((todo, index) => ({
        ...todo,
        order: typeof todo.order === 'number' ? todo.order : index
      }));
    } catch {
      return [];
    }
  }
}
