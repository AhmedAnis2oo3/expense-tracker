// src/app/components/navbar/navbar.component.ts
// Sidebar navigation component

import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  @Input()  sidebarOpen = false;
  @Output() closeSidebar = new EventEmitter<void>();

  onClose(): void { this.closeSidebar.emit(); }
}
