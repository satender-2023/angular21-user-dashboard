import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';

import { UserService } from '../services/user.service';
import { RoleChartComponent } from './role-chart.component';
import { UserFormComponent } from '../user-form/user-form.component';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, RoleChartComponent, UserFormComponent],
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss']
})
export class UserDashboardComponent {

  users$!: Observable<any[]>;

  isModalOpen = false;

  UserFormComponent: any;

  constructor(private userService: UserService) {

    this.users$ = this.userService.users$;

  }

 openModal() {
  this.isModalOpen = true;
}

  closeModal = () => {
    this.isModalOpen = false;
  };
}