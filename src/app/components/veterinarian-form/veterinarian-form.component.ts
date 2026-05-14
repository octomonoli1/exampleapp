import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { VeterinarianService } from '../../services/veterinarian.service';

@Component({
  selector: 'app-veterinarian-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './veterinarian-form.component.html',
  styleUrl: './veterinarian-form.component.css'
})
export class VeterinarianFormComponent implements OnInit {
  vetForm!: FormGroup;
  isEditMode = false;
  vetId: string | null = null;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private veterinarianService: VeterinarianService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.vetForm = this.fb.group({
      name: ['', Validators.required],
      specialty: ['', Validators.required],
      phone: ['', Validators.required]
    });

    this.vetId = this.route.snapshot.paramMap.get('id');
    if (this.vetId) {
      this.isEditMode = true;
      this.veterinarianService.getVeterinarian(this.vetId).subscribe(vet => {
        if (vet) {
          this.vetForm.patchValue(vet);
        }
      });
    }
  }

  onSubmit(): void {
    if (this.vetForm.invalid) return;
    
    this.loading = true;
    if (this.isEditMode && this.vetId) {
      this.veterinarianService.updateVeterinarian(this.vetId, this.vetForm.value).subscribe(() => {
        this.router.navigate(['/app/veterinarians']);
      });
    } else {
      this.veterinarianService.addVeterinarian(this.vetForm.value).subscribe(() => {
        this.router.navigate(['/app/veterinarians']);
      });
    }
  }
}
