import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AppointmentService } from '../../services/appointment.service';
import { PatientService } from '../../services/patient.service';
import { VeterinarianService } from '../../services/veterinarian.service';
import { Appointment } from '../../models/appointment.model';

@Component({
  selector: 'app-appointment-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './appointment-list.component.html',
  styleUrl: './appointment-list.component.css'
})
export class AppointmentListComponent implements OnInit {
  appointments: (Appointment & { patientName?: string, vetName?: string })[] = [];
  loading = true;

  constructor(
    private appointmentService: AppointmentService,
    private patientService: PatientService,
    private veterinarianService: VeterinarianService
  ) {}

  ngOnInit(): void {
    this.appointmentService.appointments$.subscribe(appointments => {
      this.patientService.patients$.subscribe(patients => {
        this.veterinarianService.vets$.subscribe(vets => {
          this.appointments = appointments.map(a => ({
            ...a,
            patientName: patients.find(p => p.id === a.patientId)?.name || 'Desconocido',
            vetName: vets.find(v => v.id === a.veterinarianId)?.name || 'Desconocido'
          }));
          this.loading = false;
        });
      });
    });
    
    this.appointmentService.getAppointments().subscribe();
    this.patientService.getPatients().subscribe();
    this.veterinarianService.getVeterinarians().subscribe();
  }

  deleteAppointment(id: string) {
    if (confirm('¿Está seguro de cancelar esta cita?')) {
      this.appointmentService.deleteAppointment(id).subscribe();
    }
  }

  updateStatus(id: string, status: 'pending' | 'completed' | 'cancelled') {
    this.appointmentService.updateAppointment(id, { status }).subscribe();
  }
}
