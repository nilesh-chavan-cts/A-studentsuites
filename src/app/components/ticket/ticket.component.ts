import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ApiRequestService } from 'src/app/services/api-request.service';
import { PopupService } from 'src/app/services/popup.service';
import { ValidationService } from 'src/app/services/validation.service';

@Component({
  selector: 'app-ticket',
  templateUrl: './ticket.component.html',
  styleUrls: ['./ticket.component.css']
})
export class TicketComponent {
  formData: any;
  ticketForm: FormGroup;

  urgencyOptions = [
    { value: 'Flooding / Running Water', label: 'Flooding / Running Water' },
    { value: 'Need Immediate Attention', label: 'Need Immediate Attention' },
    { value: 'Can wait a few hours', label: 'Can wait a few hours' },
    { value: 'Room Mate Issues', label: 'Room Mate Issues' }
  ];

  propertyOptions: any[] = [];
  unitOptions: any[] = [];

  constructor(private fb: FormBuilder, private apiService: ApiRequestService,public popupService: PopupService, 
    private route: ActivatedRoute,private validationService : ValidationService) {
    this.ticketForm = this.fb.group({
      fullName: ['', [Validators.required, this.validationService.nameValidator.bind(this.validationService)]], // At least two words
      contactNumber: ['', [Validators.required,  this.validationService.phoneNumberValidator.bind(this.validationService)]], // 10 or 11 digits only
      property: ['', [Validators.required]],
      unit: ['', [Validators.required]],
      urgency: ['', [Validators.required]],
      descriptionOfProblem: ['', [Validators.required]]
    });
  }

  ngOnInit() {
    this.getPropertyList();
  }

  ngAfterViewInit() {
    setTimeout(() => {
      const formElement = document.getElementById('ticketForm');
      formElement?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 500);
  }

  getPropertyList() {
    this.apiService.getPropertyList({}).subscribe({
      next: (response: any) => {
          this.propertyOptions = response.map((property: any) => ({
            value: property.id,
            label: property.name
          }));
        },
        error: (error)=>{
          this.popupService.showError(error.message);
        }
    });
  }

  onPropertyChange(event: any) {
    const propertyId = event.target.value;
    if (propertyId) {
      this.apiService.getPropertyDetails(propertyId).subscribe({
        next: (response: any) => {
          if (response?.units) {
            this.unitOptions = response.units.map((unit: any) => ({
              value: unit.id,
              label: unit.name
            }));
          }
        },
        error: (error) => {
          this.popupService.showError(error.message);
        }
      });
    }
  }

  onSubmit() {
    if (this.ticketForm.valid) {
      const formData = this.ticketForm.value;

      const selectedProperty = this.propertyOptions.find(
        (p: any) => p.value === formData.property
      );
      const selectedUnit = this.unitOptions.find(
        (u: any) => u.value === formData.unit
      );
      
      const apiData = {
        fullName: formData.fullName,
        contactNumber: this.validationService.removeLeadingOne(formData.contactNumber),
        propertyId: formData.property,          // property id
        propertyName: selectedProperty ? selectedProperty.label : null, // property name
        unitId: formData.unit,                  // unit id
        unitName: selectedUnit ? selectedUnit.label : null,             // unit name
        urgency: formData.urgency,
        descriptionOfProblem: formData.descriptionOfProblem
      };

      this.apiService.submitTicket(apiData).subscribe({
        next: (response) => {
          console.log('Success:', response);
          this.ticketForm.reset();
          window.location.href = '/confirmation?type=workTicket';
        },
        error: (error)=>{
          this.popupService.showError(error.message);
        }
      });
    } else {
      this.ticketForm.markAllAsTouched(); // Show errors if invalid
    }
  }

  formatPhone(event: any) {
    const formattedPhone = this.validationService.formatPhone(event);
    this.ticketForm.controls['contactNumber'].setValue(formattedPhone, { emitEvent: false });
  }
}
