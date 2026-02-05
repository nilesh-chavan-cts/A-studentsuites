import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { FormSubmissionComponent } from './components/form-submission/form-submission.component';
import { ReservationComponent } from './components/reservation/reservation.component';
import { CalendlyComponent } from './components/calendly/calendly.component';
import { ConfirmationComponent } from './components/confirmation/confirmation.component';
import { TicketComponent } from './components/ticket/ticket.component';
import { PrivacyComponent } from './components/privacy/privacy.component';

const routes: Routes = [
  { path: '', component: HomeComponent,pathMatch: 'full' }, // Default route
  { path: 'google', component: HomeComponent },
  { path: 'fb', component: HomeComponent },
  { path: 'form-submit/:type', component: FormSubmissionComponent }, // Direct form access
  { path: 'form-submit', component: FormSubmissionComponent }, // Form submission after filling form
  { path: 'reservation', component: ReservationComponent}, // Make reservation details page
  { path: 'schedule-tour', component: CalendlyComponent }, // Calendly scheduling page
  { path: 'confirmation', component: ConfirmationComponent},
  { path: 'workTicket', component: TicketComponent },
  { path: 'privacy', component: PrivacyComponent },

  { path: '**', redirectTo: '', pathMatch: 'full' },
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
