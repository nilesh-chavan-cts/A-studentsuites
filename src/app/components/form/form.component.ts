import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { ApiRequestService } from '../../services/api-request.service';
import { NavigationExtras, Router } from '@angular/router';
import { ValidationService } from 'src/app/services/validation.service';
import { PopupService } from 'src/app/services/popup.service';
import { UtilsService } from 'src/app/services/utils.service';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent {
  reservationForm: FormGroup;

  constructor(private fb: FormBuilder,private apiService: ApiRequestService, private router: Router,
    private validationService : ValidationService,public popupService: PopupService,public utilService: UtilsService) {
    this.reservationForm = this.fb.group({
      name: ['', [Validators.required,  this.validationService.nameValidator.bind(this.validationService)]], // At least two words
      email: ['', [Validators.required, this.validationService.emailValidator.bind(this.validationService)]], // Email validation
      phone: ['', [Validators.required, this.validationService.phoneNumberValidator.bind(this.validationService)]] // 10 or 11 digits only
    });

    sessionStorage.removeItem("reservationData");
    sessionStorage.removeItem("formData");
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
        mobilePhone: this.validationService.removeLeadingOne(formData.phone)
      },
      siteSource: siteSource,
      leadSource:leadSource
    };

      this.apiService.submitFormData(orderData).subscribe({
        next: (response) => {
          console.log('Success:', response);
          sessionStorage.setItem('formData', JSON.stringify(response));
          this.utilService.trackConversionEvent(orderData.renter);
          this.router.navigate(['/form-submit'], {queryParams: {}});
        },
        error: (error)=>{this.popupService.showError(error.message);}
      });
    } else {
      this.reservationForm.markAllAsTouched(); // Show errors if invalid
    }
  }

  formatPhone(event: any) {
    const formattedPhone = this.validationService.formatPhone(event);
    this.reservationForm.controls['phone'].setValue(formattedPhone, { emitEvent: false });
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
