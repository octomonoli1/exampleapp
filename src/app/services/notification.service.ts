import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Notification } from '../models/notification.model';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private mockData: Notification[] = [
    { id: '1', message: 'Tienes una cita hoy con Firulais.', date: new Date().toISOString(), read: false, type: 'info' },
    { id: '2', message: 'Stock bajo de vacunas antirrábicas.', date: new Date(Date.now() - 86400000).toISOString(), read: false, type: 'warning' }
  ];
  private notificationsSubject = new BehaviorSubject<Notification[]>([...this.mockData]);
  notifications$ = this.notificationsSubject.asObservable();

  constructor() { }

  getNotifications(): Observable<Notification[]> {
    return of(this.mockData).pipe(delay(300));
  }

  markAsRead(id: string): void {
    const index = this.mockData.findIndex(n => n.id === id);
    if (index > -1) {
      this.mockData[index].read = true;
      this.notificationsSubject.next([...this.mockData]);
    }
  }

  markAllAsRead(): void {
    this.mockData = this.mockData.map(n => ({ ...n, read: true }));
    this.notificationsSubject.next([...this.mockData]);
  }
}
