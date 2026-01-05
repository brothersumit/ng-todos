import { Injectable } from '@angular/core';
import { v4 as uuid } from 'uuid';
import { TodoType } from '../todos/todos';

@Injectable({
  providedIn: 'root',
})
export class TodosService {
  todos: TodoType[] = [
    { id: uuid(), title: 'Learn Angular', completed: false },
    { id: uuid(), title: 'Build a Todo App', completed: false },
  ];
  

}
