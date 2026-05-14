import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Veterinarian } from '../models/veterinarian.model';

@Injectable({
  providedIn: 'root'
})
export class VeterinarianService {
  private mockData: Veterinarian[] = [
    { id: '1', name: 'Dr. López', specialty: 'Cirugía', phone: '555-1001' },
    { id: '2', name: 'Dra. Martínez', specialty: 'Dermatología', phone: '555-1002' }
  ];
  private vetsSubject = new BehaviorSubject<Veterinarian[]>([...this.mockData]);
  vets$ = this.vetsSubject.asObservable();

  constructor() { }

  getVeterinarians(): Observable<Veterinarian[]> {
    return of(this.mockData).pipe(delay(500));
  }

  getVeterinarian(id: string): Observable<Veterinarian | undefined> {
    return of(this.mockData.find(v => v.id === id)).pipe(delay(300));
  }

  addVeterinarian(vet: Omit<Veterinarian, 'id'>): Observable<Veterinarian> {
    const newVet: Veterinarian = { ...vet, id: Date.now().toString() };
    this.mockData.push(newVet);
    this.vetsSubject.next([...this.mockData]);
    return of(newVet).pipe(delay(500));
  }

  updateVeterinarian(id: string, updates: Partial<Veterinarian>): Observable<Veterinarian | undefined> {
    const index = this.mockData.findIndex(v => v.id === id);
    if (index > -1) {
      this.mockData[index] = { ...this.mockData[index], ...updates };
      this.vetsSubject.next([...this.mockData]);
      return of(this.mockData[index]).pipe(delay(500));
    }
    return of(undefined).pipe(delay(500));
  }

  deleteVeterinarian(id: string): Observable<boolean> {
    const initialLength = this.mockData.length;
    this.mockData = this.mockData.filter(v => v.id !== id);
    this.vetsSubject.next([...this.mockData]);
    return of(this.mockData.length !== initialLength).pipe(delay(500));
  }
}
