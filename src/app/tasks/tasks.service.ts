
import { Injectable } from '@angular/core';
import { type NewTaskData } from './task/task.model'

@Injectable({ providedIn: 'root' })
export class TasksService {
  private tasks = [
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

  constructor() {
    const task = localStorage.getItem('tasks')
    if(task) this.tasks = JSON.parse(task)
  }

  get_user_tasks(userId: string) {
    return this.tasks.filter((task) => task.userId == userId)
  }

  remove_task(id: string) {
    this.tasks = this.tasks.filter(x => x.id !== id);
    this.save_task();
  }

  add_task(taskData: NewTaskData, userId: string) {
    this.tasks.unshift({
      id: Math.random().toString(),
      userId: userId,
      title: taskData.title,
      summary: taskData.summary,
      dueDate: taskData.date
    });

    this.save_task();
  }

  private save_task() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks))
  }
}
