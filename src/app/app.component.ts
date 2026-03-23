import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';  
import { NavbarComponent } from './navbar/navbar.component'; 
import { TaskListComponent } from './tasklist/tasklist.component';  
import { TaskAddComponent } from './taskadd/taskadd.component'; 
import { TaskDetailComponent } from './taskdetails/taskdetails.component';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [RouterModule, NavbarComponent, TaskListComponent, TaskAddComponent,TaskDetailComponent]  
})
export class AppComponent {
  title = 'TaskFlow';
}