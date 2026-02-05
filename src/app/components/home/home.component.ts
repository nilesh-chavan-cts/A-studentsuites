import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TrafficSourceTrackerService } from 'src/app/traffic-source-tracker.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  constructor(private router: Router,private trafficSourceTrackerService :TrafficSourceTrackerService) {}

  ngOnInit() {
    this.setTrafficSources();
  }
  
  moveToWorkTicket(){
    window.location.href = '/workTicket'; // Redirect to the schedule page
  }

  private setTrafficSources(): void {
    const currentUrl = this.router.url;
  
    // Set siteSource based on route
    if (currentUrl.includes('/google')) {
      sessionStorage.setItem('siteSource', 'GOOGLE');
    } else if (currentUrl.includes('/fb')) {
      sessionStorage.setItem('siteSource', 'FB_REDIRECT');
    }
  
    // Get leadSource from the tracking service
    const sourceMedium = this.trafficSourceTrackerService.getSourceMedium();
    let leadSource = '';
  
    if (sourceMedium['ga_source']) {
      leadSource = sourceMedium['ga_source'];
    }
    if (sourceMedium['ga_medium']) {
      leadSource += ` / ${sourceMedium['ga_medium']}`;
    }
    if (sourceMedium['ga_campaign']) {
      leadSource += ` / ${sourceMedium['ga_campaign']}`;
    }
  
    sessionStorage.setItem('leadSource', leadSource);
  }
  
}

