import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { VeterinarianService } from '../../services/veterinarian.service';
import { Veterinarian } from '../../models/veterinarian.model';

@Component({
  selector: 'app-veterinarian-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './veterinarian-list.component.html',
  styleUrl: './veterinarian-list.component.css'
})
export class VeterinarianListComponent implements OnInit {
  veterinarians: Veterinarian[] = [];
  loading = true;

  constructor(private veterinarianService: VeterinarianService) {}

  ngOnInit(): void {
    this.veterinarianService.vets$.subscribe(data => {
      this.veterinarians = data;
      this.loading = false;
    });
    this.veterinarianService.getVeterinarians().subscribe();
  }

  deleteVeterinarian(id: string) {
    if (confirm('¿Está seguro de eliminar este veterinario?')) {
      this.veterinarianService.deleteVeterinarian(id).subscribe();
    }
  }
}
