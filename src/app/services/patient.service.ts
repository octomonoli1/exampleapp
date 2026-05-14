import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Patient } from '../models/patient.model';

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private mockData: Patient[] = [
    { id: '1', name: 'Firulais', species: 'Perro', breed: 'Mestizo', age: 3, ownerId: '1' },
    { id: '2', name: 'Mishi', species: 'Gato', breed: 'Siamés', age: 2, ownerId: '2' }
  ];
  private patientsSubject = new BehaviorSubject<Patient[]>([...this.mockData]);
  patients$ = this.patientsSubject.asObservable();

  constructor() { }

  getPatients(): Observable<Patient[]> {
    return of(this.mockData).pipe(delay(500));
  }

  getPatient(id: string): Observable<Patient | undefined> {
    const patient = this.mockData.find(p => p.id === id);
    return of(patient).pipe(delay(300));
  }

  getPatientsByOwner(ownerId: string): Observable<Patient[]> {
    return of(this.mockData.filter(p => p.ownerId === ownerId)).pipe(delay(300));
  }

  addPatient(patient: Omit<Patient, 'id'>): Observable<Patient> {
    const newPatient: Patient = { ...patient, id: Date.now().toString() };
    this.mockData.push(newPatient);
    this.patientsSubject.next([...this.mockData]);
    return of(newPatient).pipe(delay(500));
  }

  updatePatient(id: string, updates: Partial<Patient>): Observable<Patient | undefined> {
    const index = this.mockData.findIndex(p => p.id === id);
    if (index > -1) {
      this.mockData[index] = { ...this.mockData[index], ...updates };
      this.patientsSubject.next([...this.mockData]);
      return of(this.mockData[index]).pipe(delay(500));
    }
    return of(undefined).pipe(delay(500));
  }

  deletePatient(id: string): Observable<boolean> {
    const initialLength = this.mockData.length;
    this.mockData = this.mockData.filter(p => p.id !== id);
    this.patientsSubject.next([...this.mockData]);
    return of(this.mockData.length !== initialLength).pipe(delay(500));
  }
}
