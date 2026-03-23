import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';  
import { TaskService } from '../services/task.service';
import { Task } from '../models/task.models';
@Component({
  selector: 'app-task-list',
  standalone: true,
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css'],
  imports: [RouterModule] 
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];  

  constructor(private taskService: TaskService, private router: Router) {}

  ngOnInit(): void {
    this.tasks = this.taskService.getTasks();  

  }
  viewTaskDetails(taskId: number): void {
    this.router.navigate([`/task/${taskId}`]);  
  }

  
  deleteTask(taskId: number): void {
    this.taskService.deleteTask(taskId);  
    this.tasks = this.taskService.getTasks();  
  }
}