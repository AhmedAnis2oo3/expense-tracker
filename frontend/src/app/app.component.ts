// src/app/app.component.ts
// Root component — hosts the sidebar, router outlet, and toast container

import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  title = 'ExpenseIQ';
  sidebarOpen = false;
  pageTitle = 'Dashboard';

  // Map routes to display titles
  private routeTitles: Record<string, string> = {
    '/dashboard':      'Dashboard',
    '/expenses':       'All Expenses',
    '/expenses/new':   'Add Expense',
  };

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Update page title on route change
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe((e: any) => {
        // Match edit route
        if (e.urlAfterRedirects.startsWith('/expenses/edit')) {
          this.pageTitle = 'Edit Expense';
        } else {
          this.pageTitle = this.routeTitles[e.urlAfterRedirects] || 'ExpenseIQ';
        }
      });
  }

  toggleSidebar(): void { this.sidebarOpen = !this.sidebarOpen; }
  closeSidebar(): void  { this.sidebarOpen = false; }
}
