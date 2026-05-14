import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AdminService } from '../../services/admin.service';

@Component({
  selector: 'app-admin-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './admin-user-form.component.html',
  styleUrl: './admin-user-form.component.css'
})
export class AdminUserFormComponent implements OnInit {
  userForm!: FormGroup;
  isEditMode = false;
  userId: string | null = null;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private adminService: AdminService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      role: ['receptionist', Validators.required],
      active: [true]
    });

    this.userId = this.route.snapshot.paramMap.get('id');
    if (this.userId) {
      this.isEditMode = true;
      this.adminService.getUser(this.userId).subscribe(user => {
        if (user) {
          this.userForm.patchValue(user);
        }
      });
    }
  }

  onSubmit(): void {
    if (this.userForm.invalid) return;
    
    this.loading = true;
    if (this.isEditMode && this.userId) {
      this.adminService.updateUser(this.userId, this.userForm.value).subscribe(() => {
        this.router.navigate(['/app/admin']);
      });
    } else {
      this.adminService.addUser(this.userForm.value).subscribe(() => {
        this.router.navigate(['/app/admin']);
      });
    }
  }
}
