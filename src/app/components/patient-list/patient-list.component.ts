import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PatientService } from '../../services/patient.service';
import { OwnerService } from '../../services/owner.service';
import { Patient } from '../../models/patient.model';

@Component({
  selector: 'app-patient-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './patient-list.component.html',
  styleUrl: './patient-list.component.css'
})
export class PatientListComponent implements OnInit {
  patients: (Patient & { ownerName?: string })[] = [];
  loading = true;

  constructor(
    private patientService: PatientService,
    private ownerService: OwnerService
  ) {}

  ngOnInit(): void {
    this.patientService.patients$.subscribe(patients => {
      this.ownerService.owners$.subscribe(owners => {
        this.patients = patients.map(p => ({
          ...p,
          ownerName: owners.find(o => o.id === p.ownerId)?.name || 'Desconocido'
        }));
        this.loading = false;
      });
    });
    this.patientService.getPatients().subscribe();
    this.ownerService.getOwners().subscribe();
  }

  deletePatient(id: string) {
    if (confirm('¿Está seguro de eliminar este paciente?')) {
      this.patientService.deletePatient(id).subscribe();
    }
  }
}
