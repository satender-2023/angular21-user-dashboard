import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';

import { UserService } from '../services/user.service';
import { RoleChartComponent } from './role-chart.component';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, RoleChartComponent],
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

  async openModal() {

    this.isModalOpen = true;

    const component = await import('../user-form/user-form.component');

    this.UserFormComponent = component.UserFormComponent;
  }

  closeModal = () => {
    this.isModalOpen = false;
  };
}