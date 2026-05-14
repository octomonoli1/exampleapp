import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PatientService } from '../../services/patient.service';
import { OwnerService } from '../../services/owner.service';
import { Owner } from '../../models/owner.model';

@Component({
  selector: 'app-patient-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './patient-form.component.html',
  styleUrl: './patient-form.component.css'
})
export class PatientFormComponent implements OnInit {
  patientForm!: FormGroup;
  isEditMode = false;
  patientId: string | null = null;
  loading = false;
  owners: Owner[] = [];

  constructor(
    private fb: FormBuilder,
    private patientService: PatientService,
    private ownerService: OwnerService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.patientForm = this.fb.group({
      name: ['', Validators.required],
      species: ['', Validators.required],
      breed: ['', Validators.required],
      age: [0, [Validators.required, Validators.min(0)]],
      ownerId: ['', Validators.required]
    });

    this.ownerService.owners$.subscribe(owners => this.owners = owners);
    this.ownerService.getOwners().subscribe();

    this.patientId = this.route.snapshot.paramMap.get('id');
    if (this.patientId) {
      this.isEditMode = true;
      this.patientService.getPatient(this.patientId).subscribe(patient => {
        if (patient) {
          this.patientForm.patchValue(patient);
        }
      });
    }
  }

  onSubmit(): void {
    if (this.patientForm.invalid) return;
    
    this.loading = true;
    if (this.isEditMode && this.patientId) {
      this.patientService.updatePatient(this.patientId, this.patientForm.value).subscribe(() => {
        this.router.navigate(['/app/patients']);
      });
    } else {
      this.patientService.addPatient(this.patientForm.value).subscribe(() => {
        this.router.navigate(['/app/patients']);
      });
    }
  }
}
