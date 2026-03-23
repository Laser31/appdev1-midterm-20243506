import { Component, Input } from '@angular/core';
import { Task } from '../models/task.models';

@Component({
  selector: 'app-task-info',
  templateUrl: './taskinfo.component.html',
  styleUrls: ['./taskinfo.component.css']
})
export class TaskInfoComponent {
  @Input() task!: Task;
}