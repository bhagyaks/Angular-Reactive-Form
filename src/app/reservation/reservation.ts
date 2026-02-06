import { Injectable } from '@angular/core';
import { Reservation as IReservation } from '../models/reservation';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Reservation {
  private apiUrl = 'http://localhost:3001';
  private reservations: IReservation[] = [];

  constructor(private http: HttpClient) {}

  getReservations(): Observable<IReservation[]> {
    return this.http.get<IReservation[]>(`${this.apiUrl}/reservations`);
  }
  getReservationById(id: string): Observable<IReservation> {
    return this.http.get<IReservation>(`${this.apiUrl}/reservation/${id}`);
  }
  addReservation(reservation: IReservation): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/reservation`, reservation);
  }
  deleteReservation(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/reservation/${id}`);
  }
  updateReservation(id: string, updatedReservation: IReservation): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/reservation/${id}`, updatedReservation);
  }
}
