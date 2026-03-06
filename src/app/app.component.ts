import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule} from '@angular/common';
import { Todo } from '../models/todo.model';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: false
})

export class AppComponent {
  public title = 'Todo List';

  public todos: Todo[] = [];
  public tarefas: String = "Minhas tarefas";

  public formgroup!: FormGroup;



  /**
   *
   */
  constructor(private fb: FormBuilder) {

    this.formgroup = this.fb.group({
        title: ['', Validators.compose([
            Validators.minLength(3),
            Validators.maxLength(60),
            Validators.required
        ])]
    })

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

  add(){
    const title = this.formgroup.controls['title'].value;
    const id = this.todos.length + 1;
    this.todos.push(new Todo(id, title, false));
    this.save();
    this.formgroup.reset();
  }

  save(){
    const data = JSON.stringify(this.todos);
    localStorage.setItem('todo', data);
  }
}
