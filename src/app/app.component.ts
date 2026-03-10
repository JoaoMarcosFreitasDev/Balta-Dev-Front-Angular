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
  public mode = 'list';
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

    this.load();
  }

  alterarTexto(){
    this.title = "Teste";
  }

  remove(todo: Todo){
    const index = this.todos.indexOf(todo);

    if(index !== -1){
      this.todos.splice(index, 1);
    }
    this.save();
  }

  markAsDone(todo: Todo){
    todo.done = true;
    this.save();
  }

  unmarkAsDone(todo: Todo){
    todo.done = false;
    this.save();
  }

  add(){
    const title = this.formgroup.controls['title'].value;
    const id = this.todos.length + 1;
    this.todos.push(new Todo(id, title, false));
    this.save();
    this.clear();
  }

  clear(){
    this.formgroup.reset();
  }

  save(){
    const data = JSON.stringify(this.todos);
    localStorage.setItem('todo', data);
    this.mode = 'list';
  }

  load(){
    const dados = localStorage.getItem('todo');
    this.todos = dados ? JSON.parse(dados) : [];
  }

  changeMode(mode: string){
    this.mode = mode;
  }
}
