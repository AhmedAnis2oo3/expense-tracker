// src/app/app.module.ts
// Root Angular module — declares all components and imports required modules

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Feature components (MVC Views)
import { NavbarComponent }       from './components/navbar/navbar.component';
import { DashboardComponent }    from './components/dashboard/dashboard.component';
import { ExpenseListComponent }  from './components/expense-list/expense-list.component';
import { ExpenseFormComponent }  from './components/expense-form/expense-form.component';
import { ToastComponent }        from './components/toast/toast.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    DashboardComponent,
    ExpenseListComponent,
    ExpenseFormComponent,
    ToastComponent,
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,   // Reactive forms (expense-form validation)
    FormsModule,           // [(ngModel)] for filter dropdowns
    AppRoutingModule,      // Client-side routing
  ],
  providers: [
    // Angular 17+ recommended HTTP client provider
    provideHttpClient(withInterceptorsFromDi()),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
