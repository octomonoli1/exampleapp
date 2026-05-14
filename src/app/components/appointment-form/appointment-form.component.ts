import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AppointmentService } from '../../services/appointment.service';
import { PatientService } from '../../services/patient.service';
import { VeterinarianService } from '../../services/veterinarian.service';
import { Patient } from '../../models/patient.model';
import { Veterinarian } from '../../models/veterinarian.model';

@Component({
  selector: 'app-appointment-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './appointment-form.component.html',
  styleUrl: './appointment-form.component.css'
})
export class AppointmentFormComponent implements OnInit {
  appForm!: FormGroup;
  isEditMode = false;
  appId: string | null = null;
  loading = false;
  patients: Patient[] = [];
  veterinarians: Veterinarian[] = [];

  constructor(
    private fb: FormBuilder,
    private appointmentService: AppointmentService,
    private patientService: PatientService,
    private veterinarianService: VeterinarianService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.appForm = this.fb.group({
      date: ['', Validators.required],
      time: ['', Validators.required],
      patientId: ['', Validators.required],
      veterinarianId: ['', Validators.required],
      reason: ['', Validators.required],
      status: ['pending', Validators.required]
    });

    this.patientService.patients$.subscribe(data => this.patients = data);
    this.veterinarianService.vets$.subscribe(data => this.veterinarians = data);
    this.patientService.getPatients().subscribe();
    this.veterinarianService.getVeterinarians().subscribe();

    this.appId = this.route.snapshot.paramMap.get('id');
    if (this.appId) {
      this.isEditMode = true;
      this.appointmentService.getAppointment(this.appId).subscribe(app => {
        if (app) {
          this.appForm.patchValue(app);
        }
      });
    }
  }

  onSubmit(): void {
    if (this.appForm.invalid) return;
    
    this.loading = true;
    if (this.isEditMode && this.appId) {
      this.appointmentService.updateAppointment(this.appId, this.appForm.value).subscribe(() => {
        this.router.navigate(['/app/appointments']);
      });
    } else {
      this.appointmentService.addAppointment(this.appForm.value).subscribe(() => {
        this.router.navigate(['/app/appointments']);
      });
    }
  }
}
