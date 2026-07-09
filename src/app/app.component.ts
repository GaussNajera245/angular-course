import { Component } from '@angular/core';
import { DUMMY_USERS, UserType, empty } from './dummy-users'

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})

export class AppComponent {
  users = DUMMY_USERS;
  selectedUser_: UserType = empty
  selectedUserId?: string

  get selectedUser() {
    return this.users.find((user) => user.id === this.selectedUserId)!
  }

  onSelectUser(id: string){
    this.selectedUserId = id
  }
}
