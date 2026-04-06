import { Component } from '@angular/core';
import { TaskService } from '../services/task.service';
import { Router } from '@angular/router';
import { Task } from '../models/task.models';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-task-add',
  standalone: true,
  templateUrl: './task-add.component.html',
  imports: [FormsModule]  
})
export class TaskAddComponent {
  task: Task = {
    id: 0,
    title: '',
    description: '',
    dueDate: new Date(),
    status: 'Pending',
    priority: 'Medium'
  };

  constructor(private taskService: TaskService, private router: Router) {}

  onSubmit() {
    console.log('Submitting task:', this.task);
    this.task.id = Date.now(); 
    this.taskService.addTask(this.task);
    this.router.navigate(['/']);
  }
}