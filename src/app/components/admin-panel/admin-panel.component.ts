import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AdminService } from '../../services/admin.service';
import { SystemUser } from '../../models/system-user.model';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-panel.component.html',
  styleUrl: './admin-panel.component.css'
})
export class AdminPanelComponent implements OnInit {
  users: SystemUser[] = [];
  loading = true;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.adminService.users$.subscribe(data => {
      this.users = data;
      this.loading = false;
    });
    this.adminService.getUsers().subscribe();
  }

  deleteUser(id: string) {
    if (confirm('¿Está seguro de eliminar este usuario del sistema?')) {
      this.adminService.deleteUser(id).subscribe();
    }
  }

  toggleActive(user: SystemUser) {
    this.adminService.updateUser(user.id, { active: !user.active }).subscribe();
  }
}
