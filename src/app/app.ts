import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule} from '@angular/common';
import { Todo } from '../models/todo.model';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  public title = 'Todo List';

  public todos: Todo[] = [];
  public tarefas: String = "Minhas tarefas";

  /**
   *
   */
  constructor() {
    this.todos.push(new Todo(1, 'Comprar pão', false));
    this.todos.push(new Todo(2, 'Comprar leite', false));
    this.todos.push(new Todo(3, 'Tomar café', true));
  }

  alterarTexto(){
    this.title = "Teste";
  }

  remove(todo: Todo){
    const index = this.todos.indexOf(todo);

    if(index !== -1){
      this.todos.splice(index, 1);
    }
  }

  markAsDone(todo: Todo){
    todo.done = true;
  }

  unmarkAsDone(todo: Todo){
    todo.done = false;
  }
}
