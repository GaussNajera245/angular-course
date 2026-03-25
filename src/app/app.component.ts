import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { UserComponent } from './user/user.component';
import { DUMMY_USERS, UserType, empty } from './dummy-users'
import { TaskComponent } from './task/task.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, UserComponent, TaskComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  users = DUMMY_USERS;
  selectedUser: UserType = empty
  selectedUsersName = ''

  onSelectUser(id: string){
    const choosed: UserType = this.users.find((x) => x.id == id)!
    
    this.selectedUser = choosed
    this.selectedUsersName = choosed.name
    
    console.log("HI THERE< YOU CLICKED", choosed)
  }
}
