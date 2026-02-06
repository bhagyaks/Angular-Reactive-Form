import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Reservation } from '../reservation/reservation';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-reservation-form',
  standalone: false,
  templateUrl: './reservation-form.html',
  styleUrl: './reservation-form.css',
})
export class ReservationForm implements OnInit {
  reservation: FormGroup = new FormGroup({});
  constructor(
    private fb: FormBuilder,
    private reservationService: Reservation,
    private router: Router,
    private activatedRoute: ActivatedRoute,
  ) {}
  ngOnInit() {
    this.reservation = this.fb.group({
      checkInDate: ['', Validators.required],
      checkOutDate: ['', Validators.required],
      guestName: ['', [Validators.required, Validators.minLength(2)]],
      guestEmail: ['', [Validators.required, Validators.email]],
      roomNumber: ['', Validators.required],
    });
    let id = this.activatedRoute.snapshot.paramMap.get('id');
    if (id) {
      this.reservationService
        .getReservationById(id)
        .subscribe((data) => this.reservation.patchValue(data));
    }
  }
  get formControls() {
    return this.reservation.controls;
  }
  onSubmit() {
    if (this.reservation.invalid) {
      return;
    }
    let newReservation = this.reservation.value;
    let id = this.activatedRoute.snapshot.paramMap.get('id');
    if (id) {
      this.reservationService.updateReservation(id, newReservation).subscribe();
    } else {
      this.reservationService.addReservation(newReservation).subscribe();
    }
    this.reservation.reset();
    this.router.navigate(['/list']);
  }
}
