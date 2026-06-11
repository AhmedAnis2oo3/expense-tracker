// src/app/components/toast/toast.component.ts
// Global toast notification display component

import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { ToastService, Toast } from '../../services/toast.service';

@Component({
  selector: 'app-toast',
  templateUrl: './toast.component.html',
})
export class ToastComponent implements OnInit, OnDestroy {
  toasts: (Toast & { visible: boolean })[] = [];
  private sub!: Subscription;

  constructor(private toastService: ToastService) {}

  ngOnInit(): void {
    this.sub = this.toastService.toasts$.subscribe((toast) => {
      const t = { ...toast, visible: true };
      this.toasts.push(t);
      // Auto-remove after duration
      setTimeout(() => this.remove(t.id), toast.duration);
    });
  }

  ngOnDestroy(): void { this.sub?.unsubscribe(); }

  remove(id: number): void {
    this.toasts = this.toasts.filter((t) => t.id !== id);
  }

  iconFor(type: string): string {
    return { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' }[type] || 'ℹ️';
  }
}
