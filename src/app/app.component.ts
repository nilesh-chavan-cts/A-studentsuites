import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { PopupService } from './services/popup.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  constructor() {}

  ngOnInit() {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual'; // Disable automatic scroll restoration
    }
  }
}
