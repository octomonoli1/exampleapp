import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppointmentService } from '../../services/appointment.service';
import { PatientService } from '../../services/patient.service';
import { OwnerService } from '../../services/owner.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  stats = {
    patients: 0,
    owners: 0,
    appointmentsToday: 0
  };

  recentAppointments: any[] = [];

  constructor(
    private appointmentService: AppointmentService,
    private patientService: PatientService,
    private ownerService: OwnerService
  ) {}

  ngOnInit(): void {
    this.patientService.patients$.subscribe(data => this.stats.patients = data.length);
    this.ownerService.owners$.subscribe(data => this.stats.owners = data.length);
    this.appointmentService.appointments$.subscribe(data => {
      this.stats.appointmentsToday = data.length; // Simplified for mockup
      this.recentAppointments = data.slice(0, 5);
    });
  }
}
