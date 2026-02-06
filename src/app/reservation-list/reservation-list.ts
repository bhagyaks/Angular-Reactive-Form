import { Component } from '@angular/core';
import { Reservation } from '../reservation/reservation';
import { Reservation as IReservation } from '../models/reservation';
import { OnInit } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-reservation-list',
  standalone: false,
  templateUrl: './reservation-list.html',
  styleUrl: './reservation-list.css',
})
export class ReservationList implements OnInit {
  reservations$: Observable<IReservation[]> | undefined;
  constructor(private reservationService: Reservation) {}
  ngOnInit(): void {
    this.reservations$ = this.reservationService.getReservations();
  }
  onDelete(id: string) {
    this.reservationService.deleteReservation(id).subscribe();
  }
}
