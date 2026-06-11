// src/app/components/dashboard/dashboard.component.ts
// Dashboard View Controller — displays expense statistics and recent transactions

import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ExpenseService } from '../../services/expense.service';
import { ToastService } from '../../services/toast.service';
import {
  ExpenseStats,
  CategoryStat,
  Expense,
  CATEGORY_META,
} from '../../models/expense.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit, OnDestroy {
  // Component state
  stats: ExpenseStats | null = null;
  isLoading = true;
  error: string | null = null;

  // For unsubscribing on destroy (memory leak prevention)
  private destroy$ = new Subject<void>();

  constructor(
    private expenseService: ExpenseService,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.loadStats();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Load dashboard statistics from the API
   */
  loadStats(): void {
    this.isLoading = true;
    this.error = null;

    this.expenseService
      .getStats()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          if (response.success && response.data) {
            this.stats = response.data;
          }
          this.isLoading = false;
        },
        error: (err) => {
          this.error = err.message;
          this.isLoading = false;
          this.toastService.error('Failed to load dashboard data');
        },
      });
  }

  /**
   * Get category emoji icon
   */
  getCategoryIcon(category: string): string {
    return CATEGORY_META[category as keyof typeof CATEGORY_META]?.icon || '📦';
  }

  /**
   * Get category color for styling
   */
  getCategoryColor(category: string): string {
    return CATEGORY_META[category as keyof typeof CATEGORY_META]?.color || '#9ca3af';
  }

  /**
   * Calculate percentage of total for a category bar chart
   */
  getCategoryPercentage(category: CategoryStat, allCategories: CategoryStat[]): number {
    if (!allCategories.length) return 0;
    const max = Math.max(...allCategories.map((c) => c.total));
    return max > 0 ? (category.total / max) * 100 : 0;
  }

  /**
   * Calculate month-over-month change percentage
   */
  getMonthChange(): number {
    if (!this.stats || !this.stats.lastMonthTotal) return 0;
    return ((this.stats.thisMonthTotal - this.stats.lastMonthTotal) / this.stats.lastMonthTotal) * 100;
  }

  /**
   * Format currency for display
   */
  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount || 0);
  }

  /**
   * Format date for display
   */
  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }
}
