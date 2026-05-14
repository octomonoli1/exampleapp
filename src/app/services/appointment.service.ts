import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Appointment } from '../models/appointment.model';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  private mockData: Appointment[] = [
    { id: '1', date: '2026-05-20', time: '10:00', patientId: '1', veterinarianId: '1', reason: 'Vacunación anual', status: 'pending' },
    { id: '2', date: '2026-05-21', time: '12:30', patientId: '2', veterinarianId: '2', reason: 'Revisión general', status: 'completed' }
  ];
  private appointmentsSubject = new BehaviorSubject<Appointment[]>([...this.mockData]);
  appointments$ = this.appointmentsSubject.asObservable();

  constructor() { }

  getAppointments(): Observable<Appointment[]> {
    return of(this.mockData).pipe(delay(500));
  }

  getAppointment(id: string): Observable<Appointment | undefined> {
    return of(this.mockData.find(a => a.id === id)).pipe(delay(300));
  }

  addAppointment(appointment: Omit<Appointment, 'id'>): Observable<Appointment> {
    const newAppointment: Appointment = { ...appointment, id: Date.now().toString() };
    this.mockData.push(newAppointment);
    this.appointmentsSubject.next([...this.mockData]);
    return of(newAppointment).pipe(delay(500));
  }

  updateAppointment(id: string, updates: Partial<Appointment>): Observable<Appointment | undefined> {
    const index = this.mockData.findIndex(a => a.id === id);
    if (index > -1) {
      this.mockData[index] = { ...this.mockData[index], ...updates };
      this.appointmentsSubject.next([...this.mockData]);
      return of(this.mockData[index]).pipe(delay(500));
    }
    return of(undefined).pipe(delay(500));
  }

  deleteAppointment(id: string): Observable<boolean> {
    const initialLength = this.mockData.length;
    this.mockData = this.mockData.filter(a => a.id !== id);
    this.appointmentsSubject.next([...this.mockData]);
    return of(this.mockData.length !== initialLength).pipe(delay(500));
  }
}
