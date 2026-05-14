import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OwnerService } from '../../services/owner.service';
import { Owner } from '../../models/owner.model';

@Component({
  selector: 'app-owner-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './owner-list.component.html',
  styleUrl: './owner-list.component.css'
})
export class OwnerListComponent implements OnInit {
  owners: Owner[] = [];
  loading = true;

  constructor(private ownerService: OwnerService) {}

  ngOnInit(): void {
    this.ownerService.owners$.subscribe(data => {
      this.owners = data;
      this.loading = false;
    });
    this.ownerService.getOwners().subscribe(); // trigger fetch
  }

  deleteOwner(id: string) {
    if (confirm('¿Está seguro de eliminar este dueño?')) {
      this.ownerService.deleteOwner(id).subscribe();
    }
  }
}
