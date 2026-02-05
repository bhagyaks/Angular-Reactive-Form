import { Injectable } from '@angular/core';
import { Reservation as IReservation } from '../models/reservation';
@Injectable({
  providedIn: 'root',
})
export class Reservation {
  private reservations: IReservation[] = [];

  constructor() {
    const storedReservations = localStorage.getItem('reservations');
    if (storedReservations) {
      this.reservations = JSON.parse(storedReservations);
    }
  }
  getReservations(): IReservation[] {
    return this.reservations;
  }
  getReservationById(id: string): IReservation | undefined {
    return this.reservations.find((res) => res.id === id);
  }
  addReservation(reservation: IReservation): void {
    reservation.id = Date.now().toString();
    this.reservations.push(reservation);
    localStorage.setItem('reservations', JSON.stringify(this.reservations));
  }
  deleteReservation(id: string): void {
    this.reservations = this.reservations.filter((res) => res.id !== id);
    localStorage.setItem('reservations', JSON.stringify(this.reservations));
  }
  updateReservation(id:string, updatedReservation: IReservation): void {
    const index = this.reservations.findIndex((res) => res.id === id);
    if (index !== -1) {
      this.reservations[index] = updatedReservation;
      localStorage.setItem('reservations', JSON.stringify(this.reservations));
    }
  }
}
