import { Component, Input } from '@angular/core';
import { UserType } from "../dummy-users"

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [],
  templateUrl: './task.component.html',
})
export class TaskComponent {
  @Input({ required: true }) user!: UserType;
  @Input({ required: true }) name!: string;
}
