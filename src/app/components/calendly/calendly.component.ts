import { Component, ElementRef, Renderer2, ViewChild, AfterViewInit } from '@angular/core';
import { environment } from '../../../environments/environment';
import { PopupService } from 'src/app/services/popup.service';

@Component({
  selector: 'app-calendly',
  templateUrl: './calendly.component.html',
  styleUrls: ['./calendly.component.css']
})
export class CalendlyComponent implements AfterViewInit {
  @ViewChild('calendlyModal') calendlyModal!: ElementRef;
  @ViewChild('calendlyDiv') calendlyDiv!: ElementRef;

  isCalendlyOpen = false;
  isLeadIdMissing = false;
  url = environment.calendly_url; // Replace with your actual Calendly URL
  leadId = '';
  name = '';
  email = '';
  location1 = '';
  timeZone: string = '';
  phoneNumber : String ='';

  isChecked = false;

  constructor(private renderer: Renderer2, public popupService: PopupService) { }

  ngAfterViewInit() {
    const storedValue = sessionStorage.getItem('calendlyConsentChecked');
    this.isChecked = storedValue === 'true';

    this.loadFormData();
    if (this.leadId && this.email) {
      this.openCalendly();
    } else {
      this.isLeadIdMissing = true;
      console.error('Reservation is not created correctly');
    }
  }

  loadFormData() {
    const formData = sessionStorage.getItem('formData');
    if (formData) {
      try {
        const parsedData = JSON.parse(formData);
        const order = parsedData.order;
        const renter = order.renter;

        this.leadId = order.orderId;
        this.name = `${renter.firstName} ${renter.lastName}`;
        this.email = renter.email;
        this.location1 = order.timeZone; // Using timezone as location
        this.phoneNumber = order.renter.mobilePhone.length === 10  ? '1' + order.renter.mobilePhone : order.renter.mobilePhone;
      } catch (error) {
        console.error('Error parsing formData:', error);
      }
    }
  }

  openCalendly() {
    this.isCalendlyOpen = true;
    const customAnswers = { a1: this.location1 || '' };
    this.timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    (window as any).Calendly.initInlineWidget({
      url: this.url+'?timezone=' + this.timeZone +'&hide_landing_page_details=1&location='+this.phoneNumber,
      parentElement: this.calendlyDiv.nativeElement,
      prefill: {
        name: `${this.name} (${this.leadId})`,
        email: this.email,
        customAnswers: customAnswers
      },
      utm: {
        utmContent: `leadId-${this.leadId}`,
        utmSource : "customer"
      }
    });
  }

  closeCalendly() {
    if (!this.isChecked) {
      return this.popupService.showError("To continue, please check the box to confirm your consent.");
    }
    this.isCalendlyOpen = false;
    window.location.href = '/confirmation?type=schedule-tour';

  }

  toggleConsent(event: Event) {
    this.isChecked = (event.target as HTMLInputElement).checked;
    sessionStorage.setItem('calendlyConsentChecked', String(this.isChecked)); // Save to localStorage
  }
}
