import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class ApiRequestService {
  private apiUrl = environment.apiUrl; 

  constructor(private http: HttpClient) {
    console.log(this.apiUrl);
   }

  submitFormData(formData: any): Observable<any> {
    return this.http.post(this.apiUrl+'order/order-submit', formData);
  }

  getPropertyList(formData: any): Observable<any> {
    return this.http.get(this.apiUrl+'utils/properties');
  }

  getPropertyDetails(propertyId: string): Observable<PropertyDetails> {
    const params = new HttpParams().set('propertyId', propertyId);
    return this.http.get<PropertyDetails>(`${this.apiUrl}utils/properties/id`, { params });
  }

  submitTicket(ticketData: any): Observable<TicketResponse> {
    return this.http.post<TicketResponse>(this.apiUrl+'utils/workTickets', ticketData, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    });
  }

  submitReservation(reservationData: any): Observable<ReservationResponse> {
    return this.http.post<ReservationResponse>(this.apiUrl+'utils/reservations', reservationData, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    });
  }
}

interface Unit {
  id: string;
  name: string;
  key: string;
}

interface PropertyDetails {
  id: string;
  name: string;
  units: Unit[];  // Array of units
  // Include other properties from the response as necessary
}

// ticket-response.interface.ts
export interface TicketResponse {
  ticketName: string | null;
  fullName: string;
  contactNumber: string;
  urgency: string;
  descriptionOfProblem: string;
  property: string;
  unit: string;
  submittedDate: string;
  completionDate: string | null;
  completedBy: string | null;
  notes: string | null;
}

export interface ReservationResponse{
  status : string | null;
  message : string | null;
  data : any;
}

