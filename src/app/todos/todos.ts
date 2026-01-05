import { Component, inject, signal } from '@angular/core';
import { TodosService } from '../services/todos.service';

export type TodoType = {
  id: string;
  title: string;
  completed: boolean;
};

@Component({
  selector: 'app-todos',
  imports: [],
  templateUrl: './todos.html',
  styleUrl: './todos.css',
})
export class Todos {
  todoService = inject(TodosService);
  newTodoTitle = signal('');

  onAddTodo() {
    if (this.newTodoTitle()) {
      this.todoService.todos.push({
        id: crypto.randomUUID(),
        title: this.newTodoTitle(),
        completed: false,
      });
      this.newTodoTitle.set('');
    }
  }

  onMarkCompleted(id: string) {
    this.newTodoTitle.set('');
    return (this.todoService.todos = this.todoService.todos.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  }
}
