import { Component } from '@angular/core';
import { Reservation } from '../reservation/reservation';
import { Reservation as IReservation } from '../models/reservation';
import { OnInit } from '@angular/core';
@Component({
  selector: 'app-reservation-list',
  standalone: false,
  templateUrl: './reservation-list.html',
  styleUrl: './reservation-list.css',
})
export class ReservationList implements OnInit {
  reservations: IReservation[] = [];
  constructor(public reservationService: Reservation) {}
  ngOnInit() {
    this.reservations = this.reservationService.getReservations();
  }
  onDelete(id: string) {
    this.reservationService.deleteReservation(id);
  }
}
