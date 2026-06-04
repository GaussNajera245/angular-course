import { Component, Input } from '@angular/core'

import { UserType } from "../dummy-users"
import { TaskComponent } from './task/task.component'
import { UserComponent } from '../user/user.component'
import { NewTaskComponent } from '../tasks/new-task/new-task.component'
import { type NewTaskData } from './task/task.model'

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [TaskComponent, UserComponent, NewTaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TasksComponent {
  @Input({ required: true }) user!: UserType;
  // @Input({ required: true }) userId!: string;
  @Input({ required: true }) name!: string;

  isAddingTask = false;
  tasks = [
    {
      id: 't1',
      userId: 'u1',
      title: 'Master Angular',
      summary:
        'Learn all the basic and advanced features of Angular & how to apply them.',
      dueDate: '2025-12-31',
    },
    {
      id: 't2',
      userId: 'u3',
      title: 'Build first prototype',
      summary: 'Build a first prototype of the online shop website',
      dueDate: '2024-05-31',
    },
    {
      id: 't3',
      userId: 'u3',
      title: 'Prepare issue template',
      summary:
        'Prepare and describe an issue template which will help with project management',
      dueDate: '2024-06-15',
    }
  ];


  get user_tasks() {
    return this.tasks.filter((task) => task.userId == this.user.id )
  }

  completeTask(id: string) {
    this.tasks = this.tasks.filter( x => x.id !== id)
  }

  onStartAddTask() {
    this.isAddingTask = true
  }

  onCancelAddTask() {
    this.isAddingTask = false
  }

  onAddTask(taskData: NewTaskData) {

    this.tasks.unshift({
      id: Math.random().toString(),
      userId: this.user.id,
      title: taskData.title,
      summary: taskData.summary,
      dueDate: taskData.date
    });

    this.isAddingTask = false;
  }
}
