import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './components/home/home.component';
import { HeaderComponent } from './components/header/header.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FooterComponent } from './components/footer/footer.component';
import { FormComponent } from './components/form/form.component';
import { HttpClientModule } from '@angular/common/http';
import { FormSubmissionComponent } from './components/form-submission/form-submission.component';
import { ReservationComponent } from './components/reservation/reservation.component';
import { CalendlyComponent } from './components/calendly/calendly.component';
import { ConfirmationComponent } from './components/confirmation/confirmation.component';
import { TicketComponent } from './components/ticket/ticket.component';
import { LicenceComponent } from './components/licence/licence.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ErrorPopupComponent } from './components/error-popup/error-popup.component';
import { DatepickerComponent } from './components/datepicker/datepicker.component';
import { NgbDatepickerModule, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { PrivacyComponent } from './components/privacy/privacy.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    HeaderComponent,
    FooterComponent,
    FormComponent,
    FormSubmissionComponent,
    ReservationComponent,
    CalendlyComponent,
    ConfirmationComponent,
    TicketComponent,
    LicenceComponent,
    NavbarComponent,
    ErrorPopupComponent,
    DatepickerComponent,
    PrivacyComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule, 
    ReactiveFormsModule,
    HttpClientModule,
    NgbModule
    ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
