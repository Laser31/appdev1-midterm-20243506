import { Injectable } from '@angular/core';
import { Task } from '../models/task.models';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks: Task[] = [
    {
      id: 1,
      title: 'Complete project proposal',
      description: 'Write and submit the project proposal for the new initiative.',
      dueDate: new Date('2026-04-15'),
      status: 'Pending',
      priority: 'High'
    },
    {
      id: 2,
      title: 'Review code changes',
      description: 'Review the pull request for the authentication module.',
      dueDate: new Date('2026-04-10'),
      status: 'In Progress',
      priority: 'Medium'
    },
    {
      id: 3,
      title: 'Update documentation',
      description: 'Update the API documentation with the latest changes.',
      dueDate: new Date('2026-04-20'),
      status: 'Pending',
      priority: 'Low'
    }
  ];

  addTask(task: Task): void {
    this.tasks.push(task);
  }

  getTasks(): Task[] {
    return this.tasks;
  }

  getTaskById(id: number): Task | undefined {
    return this.tasks.find(task => task.id === id);
  }

  updateTask(id: number, updatedTask: Task): void {
    const index = this.tasks.findIndex(task => task.id === id);
    if (index !== -1) {
      this.tasks[index] = updatedTask;
    }
  }

  deleteTask(id: number): void {
    this.tasks = this.tasks.filter(task => task.id !== id);
  }
}