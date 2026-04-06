import { Component, OnInit } from '@angular/core';
import { TaskService } from '../services/task.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Task } from '../models/task.models';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-edit',
  standalone: true,
  templateUrl: './taskedit.component.html',
  styleUrls: ['./taskedit.component.css'],
  imports: [FormsModule, CommonModule]
})
export class TaskEditComponent implements OnInit {
  task: Task | undefined;

  constructor(
    private route: ActivatedRoute,
    private taskService: TaskService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const taskId = +this.route.snapshot.paramMap.get('id')!;
    this.task = this.taskService.getTaskById(taskId);
  }

  onSubmit() {
    if (this.task) {
      this.taskService.updateTask(this.task.id, this.task);
      this.router.navigate(['/tasks', this.task.id]);
    }
  }
}