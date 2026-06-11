// src/app/services/toast.service.ts
// Service for displaying toast notifications across the application

import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration: number;
}

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  // Subject that components subscribe to for new toasts
  private toastSubject = new Subject<Toast>();
  public toasts$ = this.toastSubject.asObservable();
  private nextId = 0;

  /**
   * Show a success toast notification
   */
  success(message: string, duration = 3500): void {
    this.show(message, 'success', duration);
  }

  /**
   * Show an error toast notification
   */
  error(message: string, duration = 5000): void {
    this.show(message, 'error', duration);
  }

  /**
   * Show an info toast notification
   */
  info(message: string, duration = 3000): void {
    this.show(message, 'info', duration);
  }

  /**
   * Show a warning toast notification
   */
  warning(message: string, duration = 4000): void {
    this.show(message, 'warning', duration);
  }

  private show(message: string, type: Toast['type'], duration: number): void {
    this.toastSubject.next({
      id: this.nextId++,
      message,
      type,
      duration,
    });
  }
}
