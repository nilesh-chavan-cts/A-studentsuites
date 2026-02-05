import { Injectable } from '@angular/core';
import { NgbDateParserFormatter, NgbDateStruct, NgbDateAdapter } from '@ng-bootstrap/ng-bootstrap';

@Injectable({
  providedIn: 'root'
})
export class UtilsService {

  constructor() { 
  }

  majorList = ["Accounting","Agriculture","Anthropology","Area/Group Studies","Art & Art History","Arts Administration","Aviation",
    "Biology","Business","Chemistry","Communication","Computer Science","Construction", "Criminal Justice","Cybersecurity",
    "Dance","Data Science","Economics","Education","Engineering","English","Environmental Studies","Exercise Science",
    "Family Life & Human Development","Film","Finance","General Studies","Geography","Geology","Graphic Design",
    "Health Sciences","History","Hospitality Management","Information Technology","Interdisciplinary Studies",
    "Languages","Leadership","Library Media/School Library","Management","Marketing","Mathematics","Military Science","Music",
    "Nursing","Nutrition","Outdoor Recreation","Philosophy","Physical Education","Physics","Political Science","Psychology",
    "Public Administration","Secondary Education","Social Studies","Social Work","Sociology","Software Development",
    "Sports","Theatre"
  ];

  states = ["Alabama", "Alaska", "American Samoa", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "DC", "Delaware", 
    "Florida", "Georgia", "Guam", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", 
    "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", 
    "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota", "Northern Mariana Islands", "Ohio", "Oklahoma", "Oregon", 
    "Pennsylvania", "Puerto Rico", "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas", "U.S. Virgin Islands", "Utah", 
    "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming"];

  semesterLeasing = ["Spring","Fall","Summer"];

  schoolYears: string[] = ["Freshman", "Sophomore", "Junior", "Senior"];


  getMajorList() {
    return this.majorList;
  }

  getStates(){
    return this.states;
  }

  getSemesterLeasing(){
    return this.semesterLeasing;
  }

  getSchoolYears(){
    return this.schoolYears
  }

  trackConversionEvent(data:any): void {
    // Google Ads Conversion Tracking
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', {
        send_to: 'AW-16926426311/fjJjCPn26bIaEMeJk4c_' // <-- replace with actual ID
      });
      console.log('[GTAG] Conversion event fired.');
    } else {
      console.warn('[GTAG] gtag is not defined.');
    }
  
    // Facebook Pixel Conversion Tracking
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'Lead',data);
      console.log('[FBQ] Lead event fired.');
    } else {
      console.warn('[FBQ] fbq is not defined.');
    }
  }
  
  
}


@Injectable()
export class CustomDateParserFormatter extends NgbDateParserFormatter {
  readonly DELIMITER = '/';

  parse(value: string): NgbDateStruct | null {
    if (value) {
      const date = value.split(this.DELIMITER);
      return {
        month: parseInt(date[0], 10),
        day: parseInt(date[1], 10),
        year: parseInt(date[2], 10),
      };
    }
    return null;
  }

  format(date: NgbDateStruct | null): string {
    return date ? date.month + this.DELIMITER + date.day + this.DELIMITER + date.year : '';
  }
}


@Injectable()
export class CustomAdapter extends NgbDateAdapter<string> {
  readonly DELIMITER = '/';

  fromModel(value: string | null): NgbDateStruct | null {
    if (value) {
      const date = value.split(this.DELIMITER);
      return {
        month: parseInt(date[0], 10),
        day: parseInt(date[1], 10),
        year: parseInt(date[2], 10),
      };
    }
    return null;
  }

  toModel(date: NgbDateStruct | null): string | null {
    return date ? date.month + this.DELIMITER + date.day + this.DELIMITER + date.year : null;
  }
}

