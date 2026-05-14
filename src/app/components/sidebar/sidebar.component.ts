import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  menuItems = [
    { path: '/app/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/app/appointments', icon: '📅', label: 'Citas' },
    { path: '/app/owners', icon: '👥', label: 'Dueños' },
    { path: '/app/patients', icon: '🐾', label: 'Pacientes' },
    { path: '/app/veterinarians', icon: '⚕️', label: 'Veterinarios' },
    { path: '/app/admin', icon: '⚙️', label: 'Configuración' },
  ];
}
