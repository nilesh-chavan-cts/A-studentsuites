import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-confirmation',
  templateUrl: './confirmation.component.html',
  styleUrls: ['./confirmation.component.css']
})
export class ConfirmationComponent {
  message: string = 'Thank you for your business!';

  constructor( private route: ActivatedRoute) {
  }

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      const type = params['type']; // Read from query parameters
      switch (type) {
        case 'workticket':
          this.message = 'Thank you for submitting your ticket!';
          break;
        case 'reservation':
          this.message = 'Your reservation has been confirmed!';
          break;
        case 'schedule-tour':
          this.message = 'Thank you for your business!';
          break;
        default:
          this.message = 'Thank you for your business!';
      }
    });
  }
}
