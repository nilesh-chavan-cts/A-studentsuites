import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiRequestService } from 'src/app/services/api-request.service';
import { PopupService } from 'src/app/services/popup.service';
import { UtilsService } from 'src/app/services/utils.service';
import { ValidationService } from 'src/app/services/validation.service';

@Component({
  selector: 'app-form-submission',
  templateUrl: './form-submission.component.html',
  styleUrls: ['./form-submission.component.css']
})
export class FormSubmissionComponent {
  isDirect = false;
  formData: any;
  reservationForm: FormGroup;
  clickedButton: string = '';  // Variable to track clicked button


  constructor(private fb: FormBuilder, private apiService: ApiRequestService, private router: Router,
    private route: ActivatedRoute, private validationService: ValidationService, public popupService: PopupService, public utilService: UtilsService
  ) {
    this.reservationForm = this.fb.group({
      name: ['', [Validators.required, this.validationService.nameValidator.bind(this.validationService)]], // At least two words
      email: ['', [Validators.required, this.validationService.emailValidator.bind(this.validationService)]], // Email validation
      mobilePhone: ['', [Validators.required, this.validationService.phoneNumberValidator.bind(this.validationService)]] // 10 or 11 digits only
    });
  }

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      const type = params['type']; // Read from query parameters
      if (type === 'direct') {
        this.isDirect = true;
        console.log('Direct form submission accessed >> ' + this.isDirect);
      } else {
        // Handle navigation state properly
        const storedData = sessionStorage.getItem('formData');
        if (storedData) {
          this.formData = JSON.parse(storedData);
        }
      }
    });
  }

  scheduleTour() {
    window.location.href = '/schedule-tour'; // Redirect to the schedule page
  }

  makeReservation() {
    window.location.href = '/reservation'; // Redirect to the schedule page
  }

  // Function to handle which button was clicked
  buttonClicked(buttonType: string) {
    this.clickedButton = buttonType;
  }

  onSubmit() {
    if (this.reservationForm.valid) {
      const formData = this.reservationForm.value;

      const siteSource = sessionStorage.getItem('siteSource') || null;
      const leadSource = sessionStorage.getItem('leadSource') || null;

      const orderData: Order = {
        renter: {
          firstName: formData.name,
          email: formData.email,
          mobilePhone: this.validationService.removeLeadingOne(formData.mobilePhone)
        },
        siteSource: siteSource,
        leadSource:leadSource
      };

      this.apiService.submitFormData(orderData).subscribe({
        next: (response) => {
          console.log('Success:', response);
          sessionStorage.setItem('formData', JSON.stringify(response));
          this.utilService.trackConversionEvent(orderData.renter);

          if (this.clickedButton === 'reservation') {
            this.router.navigate(['/reservation'], {
              queryParams: {}
            });
          } else if (this.clickedButton === 'tour') {
            this.router.navigate(['/schedule-tour'], {
              queryParams: {}
            });
          }
        },
        error: (error) => {
          this.popupService.showError(error.message);
        }
      });
    } else {
      this.reservationForm.markAllAsTouched(); // Show errors if invalid
    }
  }

  formatPhone(event: any) {
    const formattedPhone = this.validationService.formatPhone(event);
    this.reservationForm.controls['mobilePhone'].setValue(formattedPhone, { emitEvent: false });
  }
}

export interface Renter {
  firstName: string;
  email: string;
  mobilePhone: string;
}

export interface Order {
  renter: Renter;
  siteSource: any;
  leadSource: any;
}
