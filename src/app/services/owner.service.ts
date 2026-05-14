import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { Owner } from '../models/owner.model';

@Injectable({
  providedIn: 'root'
})
export class OwnerService {
  private mockData: Owner[] = [
    { id: '1', name: 'Juan Pérez', email: 'juan@example.com', phone: '555-0101', address: 'Calle Falsa 123' },
    { id: '2', name: 'María Gómez', email: 'maria@example.com', phone: '555-0102', address: 'Avenida Siempre Viva 742' }
  ];
  private ownersSubject = new BehaviorSubject<Owner[]>([...this.mockData]);
  owners$ = this.ownersSubject.asObservable();

  constructor() { }

  getOwners(): Observable<Owner[]> {
    return of(this.mockData).pipe(delay(500));
  }

  getOwner(id: string): Observable<Owner | undefined> {
    const owner = this.mockData.find(o => o.id === id);
    return of(owner).pipe(delay(300));
  }

  addOwner(owner: Omit<Owner, 'id'>): Observable<Owner> {
    const newOwner: Owner = { ...owner, id: Date.now().toString() };
    this.mockData.push(newOwner);
    this.ownersSubject.next([...this.mockData]);
    return of(newOwner).pipe(delay(500));
  }

  updateOwner(id: string, updates: Partial<Owner>): Observable<Owner | undefined> {
    const index = this.mockData.findIndex(o => o.id === id);
    if (index > -1) {
      this.mockData[index] = { ...this.mockData[index], ...updates };
      this.ownersSubject.next([...this.mockData]);
      return of(this.mockData[index]).pipe(delay(500));
    }
    return of(undefined).pipe(delay(500));
  }

  deleteOwner(id: string): Observable<boolean> {
    const initialLength = this.mockData.length;
    this.mockData = this.mockData.filter(o => o.id !== id);
    this.ownersSubject.next([...this.mockData]);
    return of(this.mockData.length !== initialLength).pipe(delay(500));
  }
}
