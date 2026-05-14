import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { SystemUser } from '../models/system-user.model';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private mockData: SystemUser[] = [
    { id: '1', name: 'Admin User', email: 'admin@vetclinic.com', role: 'admin', active: true },
    { id: '2', name: 'Dr. López', email: 'lopez@vetclinic.com', role: 'veterinarian', active: true },
    { id: '3', name: 'Ana Recepción', email: 'ana@vetclinic.com', role: 'receptionist', active: false }
  ];
  private usersSubject = new BehaviorSubject<SystemUser[]>([...this.mockData]);
  users$ = this.usersSubject.asObservable();

  constructor() { }

  getUsers(): Observable<SystemUser[]> {
    return of(this.mockData).pipe(delay(500));
  }

  getUser(id: string): Observable<SystemUser | undefined> {
    return of(this.mockData.find(u => u.id === id)).pipe(delay(300));
  }

  addUser(user: Omit<SystemUser, 'id'>): Observable<SystemUser> {
    const newUser: SystemUser = { ...user, id: Date.now().toString() };
    this.mockData.push(newUser);
    this.usersSubject.next([...this.mockData]);
    return of(newUser).pipe(delay(500));
  }

  updateUser(id: string, updates: Partial<SystemUser>): Observable<SystemUser | undefined> {
    const index = this.mockData.findIndex(u => u.id === id);
    if (index > -1) {
      this.mockData[index] = { ...this.mockData[index], ...updates };
      this.usersSubject.next([...this.mockData]);
      return of(this.mockData[index]).pipe(delay(500));
    }
    return of(undefined).pipe(delay(500));
  }

  deleteUser(id: string): Observable<boolean> {
    const initialLength = this.mockData.length;
    this.mockData = this.mockData.filter(u => u.id !== id);
    this.usersSubject.next([...this.mockData]);
    return of(this.mockData.length !== initialLength).pipe(delay(500));
  }
}
