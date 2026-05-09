
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UserService {

  private usersSubject = new BehaviorSubject([
    {
      id: 1,
      name: 'John',
      email: 'john@gmail.com',
      role: 'Admin'
    }
  ]);

  users$ = this.usersSubject.asObservable();

  addUser(user: any) {
    this.usersSubject.next([
      ...this.usersSubject.value,
      {
        ...user,
        id: Date.now()
      }
    ]);
  }
}
