export interface Appointment {
  id: string;
  date: string;
  time: string;
  patientId: string;
  veterinarianId: string;
  reason: string;
  status: 'pending' | 'completed' | 'cancelled';
}
