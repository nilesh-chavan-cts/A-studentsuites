import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { NgbDateAdapter, NgbDateParserFormatter, NgbDateStruct, NgbInputDatepicker, NgbInputDatepickerConfig } from '@ng-bootstrap/ng-bootstrap';
import { distinctUntilChanged } from 'rxjs';
import { ApiRequestService } from 'src/app/services/api-request.service';
import { PopupService } from 'src/app/services/popup.service';
import { CustomAdapter, CustomDateParserFormatter, UtilsService } from 'src/app/services/utils.service';
import { ValidationService } from 'src/app/services/validation.service';

@Component({
  selector: 'app-reservation',
  templateUrl: './reservation.component.html',
  styleUrls: ['./reservation.component.css'],
  providers: [
    { provide: NgbDateAdapter, useClass: CustomAdapter },
    { provide: NgbDateParserFormatter, useClass: CustomDateParserFormatter },

  ]
})
export class ReservationComponent {
  reservationForm!: FormGroup;
  orderData: any;
  // minDate:NgbDateStruct = { year: 1900, month: 1, day: 1 };
  // maxDate: NgbDateStruct = { year: 2099, month: 12, day: 31 };

  states: string[] = [];
  majorList: string[] = [];
  semesterLeasing: string[] = [];
  schoolYears: string[] = [];
  @ViewChild('consentCheckbox') consentCheckbox!: ElementRef<HTMLInputElement>;
  
  constructor(private fb: FormBuilder, private validationService: ValidationService, private apiService: ApiRequestService,
    private utilService: UtilsService, public popupService: PopupService) {
    this.majorList = this.utilService.getMajorList();
    this.states = this.utilService.getStates();
    this.semesterLeasing = this.utilService.getSemesterLeasing();
    this.schoolYears = this.utilService.getSchoolYears();
  }

  ngOnInit() {
    this.initForm();

    const savedData = sessionStorage.getItem('reservationData');
    if (savedData) {
      this.updateFormForExistingData(savedData);
    }

    this.reservationForm.controls['paymentType'].valueChanges
      .pipe(distinctUntilChanged()) // Ensures the function is only triggered when value actually changes
      .subscribe(() => {
        this.updatePaymentValidators();
      });
  }

  private initForm() {
    this.reservationForm = this.fb.group({
      // Student Information
      studentName: ['', [Validators.required, this.validationService.nameValidator.bind(this.validationService)]],
      studentDob: ['', [Validators.required]],
      studentAddress: ['', [Validators.required]],
      studentCity: ['', [Validators.required]],
      studentState: ['', [Validators.required]],
      studentZipcode: ['', [Validators.required, this.validationService.zipCodeValidator.bind(this.validationService)]],
      gender: ['', [Validators.required]],
      studentPhone: ['', [Validators.required, this.validationService.phoneNumberValidator.bind(this.validationService)]],
      studentSsn: ['', [Validators.required, this.validationService.ssnValidator.bind(this.validationService)]],
      semester: ['', [Validators.required]],
      major: ['', [Validators.required]],
      schoolYear: ['', [Validators.required]],

      // Parents Information
      parentName: ['', [Validators.required, this.validationService.nameValidator.bind(this.validationService)]],
      parentDob: ['', [Validators.required]],
      parentAddress: ['', [Validators.required]],
      parentCity: ['', [Validators.required]],
      parentState: ['', [Validators.required]],
      parentZipcode: ['', [Validators.required, this.validationService.zipCodeValidator.bind(this.validationService)]],
      parentPhone: ['', [Validators.required, this.validationService.phoneNumberValidator.bind(this.validationService)]],
      parentSsn: ['', [Validators.required, this.validationService.ssnValidator.bind(this.validationService)]],

      // Deposit Information
      paymentType: ['check', [Validators.required]],
      accountName: [''],
      routingNumber: [''],
      bankName: [''],
      accountNumber: [''],

      cardName: [''],
      cardNumber: [''], // 13-16 digits for card number
      cardBillingAddress: [''],
      cardExpirationDate: [''],
      cardCity: [''],
      cardState: [''],
      cardZipcode: [''], // 5-digit US ZIP code
      cardSecurityCode: [''], // CVV: 3-4 digits

      consent: [false],
    });

    this.updatePaymentValidators();

    this.orderData = sessionStorage.getItem('formData') ? JSON.parse(sessionStorage.getItem('formData')!) : null;

    if (this.orderData?.order?.renter) {
      const renter = this.orderData.order.renter;
      var formattedPhone = this.validationService.addLeadingOne(renter.mobilePhone);
      formattedPhone = this.validationService.formatPhone({ target: { value: formattedPhone } });

      this.reservationForm.patchValue({
        studentName: `${renter.firstName} ${renter.lastName}`,
        studentPhone: formattedPhone
      });
    }
  }

  openDatePicker(inputId: string): void {
    const dateInput = document.getElementById(inputId) as HTMLInputElement;
    if (dateInput) {
      dateInput.showPicker();
    }
  }

  preventManualInput(event: Event): void {
    if (event instanceof KeyboardEvent || event instanceof ClipboardEvent || event.type === 'beforeinput') {
      event.preventDefault(); // Blocks typing, pasting, and other manual inputs
    }
  }

  onSubmit() {
    if (!this.reservationForm.valid) {
      this.markFormGroupTouched(this.reservationForm);
      return this.popupService.showError("Fill all required fields before submitting.");
    }

    if (!this.reservationForm.controls['consent'].value) { 
      return  this.popupService.showError("To continue, please check the box to confirm your consent.");
    }

    if (!this.orderData?.order?.orderId) {
      return this.popupService.showError("Please Submit the Order Form First.");
    }

    const formData = {
      ...this.reservationForm.value,
      parentPhone: this.validationService.removeLeadingOne(this.reservationForm.value.parentPhone),
      studentPhone: this.validationService.removeLeadingOne(this.reservationForm.value.studentPhone),
      parentDob: this.validationService.formatDateMMDDYYYY(this.reservationForm.value.parentDob),
      studentDob: this.validationService.formatDateMMDDYYYY(this.reservationForm.value.studentDob),
      routingNumber :this.validationService.getOnlyDigits(this.reservationForm.value.routingNumber),
      accountNumber :this.validationService.getOnlyDigits(this.reservationForm.value.accountNumber),
      orderId: this.orderData.order.orderId
    };

    sessionStorage.setItem('reservationData', JSON.stringify(formData));

    this.apiService.submitReservation(formData).subscribe({
      next: () => window.location.href = '/confirmation?type=reservation',
      error: (error) => this.popupService.showError(error.message)
    });
  }



  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  formatPhone(event: any, fieldName: any) {
    const formattedPhone = this.validationService.formatPhone(event);
    this.reservationForm.controls[fieldName].setValue(formattedPhone, { emitEvent: false });
  }

  formatZipcode(event: any, fieldName: any) {
    const formatZipCode = this.validationService.formatZipCode(event);
    this.reservationForm.controls[fieldName].setValue(formatZipCode, { emitEvent: false });
  }

  formatSsn(event: any, fieldName: any) {
    const formatSsn = this.validationService.formatSsn(event);
    this.reservationForm.controls[fieldName].setValue(formatSsn, { emitEvent: false });
  }

  formatRoutingNumber(event: any, fieldName: any) {
    const formatRoutingNumber = this.validationService.formatRoutingNumber(event);
    this.reservationForm.controls[fieldName].setValue(formatRoutingNumber, { emitEvent: false });
  }

  formatAccountNumber(event: any, fieldName: any) {
    const formatAccountNumber = this.validationService.formatAccountNumber(event);
    this.reservationForm.controls[fieldName].setValue(formatAccountNumber, { emitEvent: false });
  }

  formatCardSecurityCode(event: any, fieldName: any) {
    const formatCardSecurityCode = this.validationService.formatCardSecurityCode(event);
    this.reservationForm.controls[fieldName].setValue(formatCardSecurityCode, { emitEvent: false });
  }

  formatCardNumber(event: any, fieldName: any) {
    const formatCardNumber = this.validationService.formatCardNumber(event);
    this.reservationForm.controls[fieldName].setValue(formatCardNumber, { emitEvent: false });
  }

  formatExpirationDate(event: any, fieldName: any) {
    const formatExpirationDate = this.validationService.formatExpirationDate(event);
    this.reservationForm.controls[fieldName].setValue(formatExpirationDate, { emitEvent: false });
  }

  updatePaymentValidators() {
    const paymentType = this.reservationForm.controls['paymentType'].value;
    // Reset all validators first
    this.reservationForm.controls['cardName'].clearValidators();
    this.reservationForm.controls['cardNumber'].clearValidators();
    this.reservationForm.controls['cardBillingAddress'].clearValidators();
    this.reservationForm.controls['cardExpirationDate'].clearValidators();
    this.reservationForm.controls['cardCity'].clearValidators();
    this.reservationForm.controls['cardState'].clearValidators();
    this.reservationForm.controls['cardZipcode'].clearValidators();
    this.reservationForm.controls['cardSecurityCode'].clearValidators();
    this.reservationForm.controls['accountName'].clearValidators();
    this.reservationForm.controls['routingNumber'].clearValidators();
    this.reservationForm.controls['bankName'].clearValidators();
    this.reservationForm.controls['accountNumber'].clearValidators();

    if (paymentType === 'debit' || paymentType === 'credit') {
      this.reservationForm.controls['cardName'].setValidators([Validators.required]);
      this.reservationForm.controls['cardNumber'].setValidators([Validators.required, this.validationService.cardNumberValidator.bind(this.validationService)]);
      this.reservationForm.controls['cardBillingAddress'].setValidators([Validators.required]);
      this.reservationForm.controls['cardExpirationDate'].setValidators([Validators.required, this.validationService.expiryDateValidator.bind(this.validationService)]);
      this.reservationForm.controls['cardCity'].setValidators([Validators.required]);
      this.reservationForm.controls['cardState'].setValidators([Validators.required]);
      this.reservationForm.controls['cardZipcode'].setValidators([Validators.required, this.validationService.zipCodeValidator.bind(this.validationService)]);
      this.reservationForm.controls['cardSecurityCode'].setValidators([Validators.required, this.validationService.cardSecurityCodeValidator.bind(this.validationService)]);
    } else if (paymentType === 'check') {
      this.reservationForm.controls['accountName'].setValidators([Validators.required]);
      this.reservationForm.controls['routingNumber'].setValidators([Validators.required, this.validationService.routingNumberValidator.bind(this.validationService)]);
      this.reservationForm.controls['bankName'].setValidators([Validators.required]);
      this.reservationForm.controls['accountNumber'].setValidators([Validators.required, this.validationService.accountNumberValidator.bind(this.validationService)]);
    }

    // Update validators
    Object.keys(this.reservationForm.controls).forEach(key => {
      this.reservationForm.controls[key].updateValueAndValidity();
    });
  }

  updateFormForExistingData(data: any) {
    this.reservationForm.patchValue(JSON.parse(data));
    var studentPhone = this.reservationForm.get('studentPhone')?.value;
    var parentPhone = this.reservationForm.get('parentPhone')?.value;
    var studentDob = this.reservationForm.get('studentDob')?.value;
    var parentDob = this.reservationForm.get('parentDob')?.value;

    if (studentPhone) {
      studentPhone = this.validationService.addLeadingOne(studentPhone);
      this.formatPhone({ target: { value: studentPhone } }, 'studentPhone');
    }

    if(parentPhone){
      parentPhone = this.validationService.addLeadingOne(parentPhone);
      this.formatPhone({ target: { value: parentPhone } }, 'parentPhone');
    }

    if(studentDob){
      studentDob = this.validationService.convertDateToYYYYMMDD(studentDob);
      this.reservationForm.controls['studentDob'].setValue(studentDob, { emitEvent: false });
    }

    if(parentDob){
      parentDob = this.validationService.convertDateToYYYYMMDD(parentDob);
      this.reservationForm.controls['parentDob'].setValue(parentDob, { emitEvent: false });
    }
  }

  // onDateInput(event: any,datepicker:NgbInputDatepicker) {
  //   let input = event.target.value;
  //   input = input.replace(/\D/g, '');
  //   if (input.length > 0) {
  //     let formattedDate = '';
  //     // Add first slash after day
  //     if (input.length > 2) {
  //       formattedDate = input.slice(0, 2) + '/' + input.slice(2);
  //     } else {
  //       formattedDate = input;
  //     }
  //     // Add second slash after month
  //     if (input.length > 4) {
  //       formattedDate = formattedDate.slice(0, 5) + '/' + formattedDate.slice(5);
  //     }
  //     // Limit to 10 characters (dd/mm/yyyy)
  //     formattedDate = formattedDate.slice(0, 10);
  //     // Update input value with formatted date
  //     event.target.value = formattedDate;
  //     // If we have a complete date, try to update the calendar
  //     if (formattedDate.length === 10) {
  //       const [day, month, year] = formattedDate.split('/');
  //       const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));

  //       if (this.isValidDate(date, day, month, year)) {
  //         this.reservationForm.patchValue({
  //           studentDob: date
  //         });

  //         const ngbDate: NgbDateStruct = {
  //           year: parseInt(year),
  //           month: parseInt(month),
  //           day: parseInt(day)
  //         };

  //         if (datepicker) {
  //           datepicker.writeValue(ngbDate);
  //           datepicker.navigateTo(ngbDate);
  //         }
  //       }
  //     }
  //   }
  // }

  // onDateSelect(date: NgbDateStruct) {
  //   const formattedDate = `${this.padZero(date.day)}/${this.padZero(date.month)}/${date.year}`;
  //   const input = document.querySelector('input') as HTMLInputElement;
  //   if (input) {
  //     input.value = formattedDate;
  //   }
  // }

  // private isValidDate(date: Date, day: string, month: string, year: string): boolean {
  //   if (isNaN(date.getTime())) return false;

  //   // Additional validation
  //   return date.getDate() === parseInt(day) &&
  //          date.getMonth() === parseInt(month) - 1 &&
  //          date.getFullYear() === parseInt(year) &&
  //          date >= new Date(this.minDate.year, this.minDate.month - 1, this.minDate.day) &&
  //          date <= new Date(this.maxDate.year, this.maxDate.month - 1, this.maxDate.day);
  // }

  // private padZero(num: number): string {
  //   return num.toString().padStart(2, '0');
  // }

  // onInputClick(event: MouseEvent) {
  //   // Prevent datepicker from opening on input click
  //   event.stopPropagation();
  //   const input = event.target as HTMLInputElement;
  //   input.focus();  
  // }

  // onInputFocus(event: FocusEvent) {
  //   const input = event.target as HTMLInputElement;
  //   if (!input.value) return;
  //   input.select();
  // }

  // onInputBlur(event: FocusEvent) {
  //   const input = event.target as HTMLInputElement;
  //   if (!input.value) return;

  //   // Format the date properly on blur if it's not complete
  //   let value = input.value.replace(/\D/g, '');

  //   // Pad with zeros if necessary
  //   while (value.length < 8) {
  //     value += '0';
  //   }

  //   if (value.length >= 8) {
  //     const day = value.slice(0, 2);
  //     const month = value.slice(2, 4);
  //     const year = value.slice(4, 8);

  //     input.value = `${day}/${month}/${year}`;
  //   }
  // }

}

