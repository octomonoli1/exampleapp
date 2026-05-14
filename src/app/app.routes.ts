import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { OwnerListComponent } from './components/owner-list/owner-list.component';
import { OwnerFormComponent } from './components/owner-form/owner-form.component';
import { PatientListComponent } from './components/patient-list/patient-list.component';
import { PatientFormComponent } from './components/patient-form/patient-form.component';
import { VeterinarianListComponent } from './components/veterinarian-list/veterinarian-list.component';
import { VeterinarianFormComponent } from './components/veterinarian-form/veterinarian-form.component';
import { AppointmentListComponent } from './components/appointment-list/appointment-list.component';
import { AppointmentFormComponent } from './components/appointment-form/appointment-form.component';
import { AdminPanelComponent } from './components/admin-panel/admin-panel.component';
import { AdminUserFormComponent } from './components/admin-user-form/admin-user-form.component';

import { PublicLayoutComponent } from './layouts/public-layout/public-layout.component';
import { PrivateLayoutComponent } from './layouts/private-layout/private-layout.component';
import { LandingComponent } from './components/landing/landing.component';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      { path: '', component: LandingComponent }
    ]
  },
  {
    path: 'app',
    component: PrivateLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'owners', component: OwnerListComponent },
      { path: 'owners/new', component: OwnerFormComponent },
      { path: 'owners/edit/:id', component: OwnerFormComponent },
      { path: 'patients', component: PatientListComponent },
      { path: 'patients/new', component: PatientFormComponent },
      { path: 'patients/edit/:id', component: PatientFormComponent },
      { path: 'veterinarians', component: VeterinarianListComponent },
      { path: 'veterinarians/new', component: VeterinarianFormComponent },
      { path: 'veterinarians/edit/:id', component: VeterinarianFormComponent },
      { path: 'appointments', component: AppointmentListComponent },
      { path: 'appointments/new', component: AppointmentFormComponent },
      { path: 'appointments/edit/:id', component: AppointmentFormComponent },
      { path: 'admin', component: AdminPanelComponent },
      { path: 'admin/users/new', component: AdminUserFormComponent },
      { path: 'admin/users/edit/:id', component: AdminUserFormComponent }
    ]
  },
  { path: '**', redirectTo: '' }
];
