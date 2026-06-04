import { Component, Input } from '@angular/core'

import { UserType } from "../dummy-users"
import { TaskComponent } from './task/task.component'
import { UserComponent } from '../user/user.component'
import { NewTaskComponent } from '../tasks/new-task/new-task.component'
import { type NewTaskData } from './task/task.model'
import { TasksService } from './tasks.service'

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [TaskComponent, UserComponent, NewTaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TasksComponent {
  @Input({ required: true }) user!: UserType;
  @Input({ required: true }) name!: string;
  isAddingTask = false;
  
  // This is a convention, if you put either 'private' or 'public' on the param of the constructor
  // AND also set the type to the Service you're using it sets a variable of the same name and instantiate
  // the service to that variable, BUT you have to predeclare that service with a decorator in order to work
  constructor(private tasksService: TasksService) {}
  
  get user_tasks() {
    return this.tasksService.get_user_tasks( this.user.id )
  }

  onStartAddTask() {
    this.isAddingTask = true
  }

  onCloseAddTask() {
    this.isAddingTask = false
  }

}
