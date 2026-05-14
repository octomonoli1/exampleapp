import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { OwnerService } from '../../services/owner.service';

@Component({
  selector: 'app-owner-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './owner-form.component.html',
  styleUrl: './owner-form.component.css'
})
export class OwnerFormComponent implements OnInit {
  ownerForm!: FormGroup;
  isEditMode = false;
  ownerId: string | null = null;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private ownerService: OwnerService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.ownerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      address: ['', Validators.required]
    });

    this.ownerId = this.route.snapshot.paramMap.get('id');
    if (this.ownerId) {
      this.isEditMode = true;
      this.ownerService.getOwner(this.ownerId).subscribe(owner => {
        if (owner) {
          this.ownerForm.patchValue(owner);
        }
      });
    }
  }

  onSubmit(): void {
    if (this.ownerForm.invalid) return;
    
    this.loading = true;
    if (this.isEditMode && this.ownerId) {
      this.ownerService.updateOwner(this.ownerId, this.ownerForm.value).subscribe(() => {
        this.router.navigate(['/app/owners']);
      });
    } else {
      this.ownerService.addOwner(this.ownerForm.value).subscribe(() => {
        this.router.navigate(['/app/owners']);
      });
    }
  }
}
