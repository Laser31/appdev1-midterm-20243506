import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';  
import { TaskService } from '../services/task.service';
import { Task } from '../models/task.models';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-task-list',
  standalone: true,
  templateUrl: './task-list.component.html',
  styleUrls: ['./tasklist.component.css'],
  imports: [RouterModule, CommonModule] 
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];  

  constructor(private taskService: TaskService, private router: Router) {}

  ngOnInit(): void {
    this.tasks = this.taskService.getTasks();  
    console.log('Tasks loaded:', this.tasks);
  }
  viewTaskDetails(taskId: number): void {
    console.log('Viewing task details for ID:', taskId);
    this.router.navigate(['/tasks', taskId]);  
  }

  
  deleteTask(taskId: number): void {
    console.log('Deleting task ID:', taskId);
    this.taskService.deleteTask(taskId);  
    this.tasks = this.taskService.getTasks();  
  }
}