import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TaskAddComponent } from './taskadd/taskadd.component';
import { TaskEditComponent } from './taskedit/taskedit.component';
import { TaskListComponent } from './tasklist/tasklist.component';
import { TaskDetailComponent } from './taskdetails/taskdetails.component';

export const routes: Routes = [
  { path: '', component: TaskListComponent },
  { path: 'tasks/add', component: TaskAddComponent },
  { path: 'tasks/edit/:id', component: TaskEditComponent },
  { path: 'tasks/:id', component: TaskDetailComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }