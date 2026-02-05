import { Injectable } from '@angular/core';
import { AbstractControl, ValidationErrors } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class ValidationService {

  constructor() { }


 /******************************Validators************************/
 
  phoneNumberValidator(control: AbstractControl) {
    const value = control.value?.replace(/\D/g, ''); // Remove non-numeric characters
    if (!value) return { required: true };
    const isStartingWithOne = value.startsWith('1');
    const isValidLength = isStartingWithOne ? value.length === 11 : value.length === 10;

    return isValidLength ? null : { invalid: true };
  }

  nameValidator(control: AbstractControl) {
    if (!control.value) return { required: true };
    let value = control.value.trim().replace(/\s+/g, ' ');
    return value.includes(' ') ? null : { invalid: true };
  }

  emailValidator(control: AbstractControl) {
    if (!control.value) return { required: true };
    const isValid = control.value?.trim().match(
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    ) !== null;
    return isValid ? null : { invalid: true };
  }

  zipCodeValidator(control: AbstractControl) {
    const value = control.value?.replace(/\D/g, ''); // Remove non-numeric characters
    if (!value) return { required: true };
    
    // Validate the length of the zip code
    const isValidLength = value.length >= 5 && value.length <= 9;
  
    return isValidLength ? null : { zipcodeInvalid: true }; // Return invalid if length is not valid
  }

  ssnValidator(control: AbstractControl) {
    const value = control.value?.replace(/\D/g, ''); // Remove non-numeric characters
    if (!value) return { required: true };
  
    // Validate the length of the SSN
    const isValidLength = value.length === 9;
  
    return isValidLength ? null : { invalidSsn: true }; // Return invalid if length is not 9
  }

  routingNumberValidator(control: AbstractControl) {
    if (!control.value) return { required: true };
  
    const routingNumber = control.value.replace(/\D/g, '');  // Remove non-numeric characters
    const isValid = routingNumber.length === 9;
  
    return isValid ? null : { invalidRoutingNumber: true };  // Valid if exactly 9 digits
  }

  accountNumberValidator(control: AbstractControl) {
    if (!control.value) return { required: true };
  
    const accountNumber = control.value.replace(/\D/g, '');  // Remove non-numeric characters
    const isValidLength = accountNumber.length >= 8 && accountNumber.length <= 12;
  
    return isValidLength ? null : { invalidAccountNumber: true };  // Valid if between 8 and 12 digits
  }

  cardSecurityCodeValidator(control: AbstractControl) {
    if (!control.value) return { required: true };
  
    const accountNumber = control.value.replace(/\D/g, '');  // Remove non-numeric characters
    const isValidLength = accountNumber.length <= 4;
    return isValidLength ? null : { invalidSecurityCode: true };  // Valid if between 8 and 12 digits
  }

  cardNumberValidator(control: AbstractControl) {
    if (!control.value) return { required: true };
  
    const accountNumber = control.value.replace(/\D/g, '');  // Remove non-numeric characters
    //const isValidLength = accountNumber.length >= 12 && accountNumber.length <= 20;
    const isValidLength = accountNumber.length == 16;

    return isValidLength ? null : { invalidAccountNumber: true };  // Valid if between 8 and 12 digits
  }


  expiryDateValidator(control: AbstractControl) {
    if (!control.value) return { required: true };

    const regex = /^(0[1-9]|1[0-2])-(\d{4})$/; // Matches MM-YYYY format
    const match = control.value.match(regex);
    if (!match) return { invalidFormat: true };

    const [_, month, year] = match;
    const enteredMonth = parseInt(month, 10);
    const enteredYear = parseInt(year, 10);

    const today = new Date();
    const currentMonth = today.getMonth() + 1; // JS months are 0-based
    const currentYear = today.getFullYear();

    if (enteredYear < currentYear || (enteredYear === currentYear && enteredMonth < currentMonth)) {
      return { expiredDate: true };
    }

    return null;
  }



   /*****************************Formatters*********************************/

  formatPhone(event: any): string {
    let value = event.target.value.replace(/\D/g, ''); // Remove non-numeric characters

    // Limit length based on first digit
    value = value.startsWith('1') ? value.substring(0, 11) : value.substring(0, 10);

    const match = value.startsWith('1')
      ? value.match(/^(\d{1})(\d{0,3})(\d{0,3})(\d{0,4})$/)
      : value.match(/^(\d{0,3})(\d{0,3})(\d{0,4})$/);

    let formattedValue = match
      ? [match[1], match[2], match[3], match[4]].filter(Boolean).join('-')
      : '';

    return formattedValue;
  }

  formatZipCode(event: any): string {
    let value = event.target.value.replace(/\D/g, ''); // Remove non-numeric characters
  
    // Format the zip code based on length
    if (value.length > 5 && value.length <= 8) {
      value = value.slice(0, 5) + '-' + value.slice(5);
    } else if (value.length >= 8) {
      value = value.slice(0, 5) + '-' + value.slice(5, 9);
    }
  
    return value;
  }

  formatSsn(event: any): string {
    let value = event.target.value.replace(/\D/g, ''); // Remove non-numeric characters
  
    // Format SSN based on length
    if (value.length > 3 && value.length <= 5) {
      value = value.slice(0, 3) + '-' + value.slice(3);
    } else if (value.length > 5 && value.length <= 9) {
      value = value.slice(0, 3) + '-' + value.slice(3, 5) + '-' + value.slice(5, 9);
    }else if(value.length >= 9){
      value = value.slice(0, 3) + '-' + value.slice(3, 5) + '-' + value.slice(5, 9);
    }
  
    return value;
  }

  formatRoutingNumber(event: any): string {
    let formattedValue = event.target.value.replace(/\D/g, ''); // Remove non-numeric characters
  
    // Format to 3 digits - 3 digits - 3 digits
    if (formattedValue.length > 3 && formattedValue.length <= 6) {
      formattedValue = formattedValue.slice(0, 3) + '-' + formattedValue.slice(3);
    } else if (formattedValue.length > 6) {
      formattedValue = formattedValue.slice(0, 3) + '-' + formattedValue.slice(3, 6) + '-' + formattedValue.slice(6, 9);
    }
  
    return formattedValue;
  }

  formatAccountNumber(event: any): string {
    let formattedValue = event.target.value.replace(/\D/g, ''); // Remove non-numeric characters
    // Add spaces after every 4 digits for better readability
    formattedValue = formattedValue.slice(0, 12);
    formattedValue = formattedValue.replace(/(\d{4})(?=\d)/g, '$1 ');
    return formattedValue;
  } 

  formatCardSecurityCode(event: any) {
    let value = event.target.value.replace(/\D/g, ''); // Remove non-numeric characters
    return value.slice(0, 4); // Limit to 4 digits
  }

  formatCardNumber(event: any): string {
    let formattedValue = event.target.value.replace(/\D/g, ''); // Remove non-numeric characters
    // Add spaces after every 4 digits for better readability
    formattedValue = formattedValue.slice(0,16);
    formattedValue = formattedValue.replace(/(\d{4})(?=\d)/g, '$1 ');
    return formattedValue;
  } 

  formatExpirationDate(event: any): void {
    let input = event.target.value.replace(/\D/g, ''); // Remove non-numeric characters
    if (input.length > 6) input = input.slice(0, 6);
    if (input.length >= 3) {
      input = input.slice(0, 2) + '-' + input.slice(2); // Insert "-" after MM
    }
    return input;
  }

  removeLeadingOne(phoneNumber: string = ''): string {
    phoneNumber = phoneNumber.replace(/\(|\)|-| /g, "");
    if (phoneNumber && phoneNumber.length === 11 && phoneNumber.startsWith("1")) {
      return phoneNumber.substring(1); // Remove the first character
    }
    return phoneNumber; // Return unchanged if conditions are not met
  }

  addLeadingOne(phoneNumber: string): string {
   return phoneNumber?.length === 10 && phoneNumber.startsWith("1")? "1" + phoneNumber : phoneNumber
  }

  formatDateMMDDYYYY(dateString: string): string {
    // Split the date string into year, month, and day
    const [year, month, day] = dateString.split("-").map(Number);
    return `${month}/${day}/${year}`;
  }
  
  convertDateToYYYYMMDD(dateString: string): string {
    // Split the date string into year, month, and day
    const [month, day, year] = dateString.split("/").map(Number);  
    return `${year}-${month}-${day}`; // Convert to YYYY-MM-DD for input[type="date"]
  }

  getOnlyDigits(value: string): string {
    return value.replace(/\D/g, "");
  }
}
