import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Task } from '../models/task.models';
import { TaskService } from '../services/task.service';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-task-detail',
  standalone: true,
  templateUrl: './task-details.component.html',
  styleUrls: ['./taskdetails.component.css'],
  imports: [CommonModule]
})
export class TaskDetailComponent implements OnInit {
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

  onEditTask(id: number) {
    this.router.navigate(['/tasks/edit', id]);
  }
}