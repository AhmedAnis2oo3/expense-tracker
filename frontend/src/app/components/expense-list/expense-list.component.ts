// src/app/components/expense-list/expense-list.component.ts
// Expense List View Controller — displays all expenses with CRUD operations

import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil, debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { FormControl } from '@angular/forms';
import { ExpenseService } from '../../services/expense.service';
import { ToastService } from '../../services/toast.service';
import {
  Expense,
  EXPENSE_CATEGORIES,
  CATEGORY_META,
} from '../../models/expense.model';

@Component({
  selector: 'app-expense-list',
  templateUrl: './expense-list.component.html',
})
export class ExpenseListComponent implements OnInit, OnDestroy {
  // Component state
  expenses: Expense[] = [];
  filteredExpenses: Expense[] = [];
  isLoading = true;
  error: string | null = null;

  // Filter controls
  searchControl = new FormControl('');
  selectedCategory = '';
  sortBy = 'date';
  sortOrder: 'asc' | 'desc' = 'desc';

  // Delete confirmation state
  showDeleteModal = false;
  expenseToDelete: Expense | null = null;
  isDeleting = false;

  // Available categories for filter dropdown
  categories = EXPENSE_CATEGORIES;

  // Total of filtered expenses
  filteredTotal = 0;

  private destroy$ = new Subject<void>();

  constructor(
    private expenseService: ExpenseService,
    private toastService: ToastService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadExpenses();

    // Search with debounce to avoid too many filter calls
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe(() => this.applyFilters());
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Load all expenses from the API
   */
  loadExpenses(): void {
    this.isLoading = true;
    this.error = null;

    this.expenseService
      .getExpenses()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          if (response.success && response.data) {
            this.expenses = response.data;
            this.applyFilters();
          }
          this.isLoading = false;
        },
        error: (err) => {
          this.error = err.message;
          this.isLoading = false;
          this.toastService.error('Failed to load expenses');
        },
      });
  }

  /**
   * Apply search, category filter, and sort to the expense list
   */
  applyFilters(): void {
    const search = (this.searchControl.value || '').toLowerCase();
    const category = this.selectedCategory;

    let result = this.expenses.filter((exp) => {
      const matchSearch =
        !search ||
        exp.title.toLowerCase().includes(search) ||
        (exp.description || '').toLowerCase().includes(search);
      const matchCategory = !category || exp.category === category;
      return matchSearch && matchCategory;
    });

    // Sort — handle date (number), amount (number), title (string)
    result.sort((a, b) => {
      if (this.sortBy === 'title') {
        const cmp = a.title.localeCompare(b.title);
        return this.sortOrder === 'asc' ? cmp : -cmp;
      }
      const av = this.sortBy === 'date' ? new Date(a.date).getTime() : a.amount;
      const bv = this.sortBy === 'date' ? new Date(b.date).getTime() : b.amount;
      return this.sortOrder === 'asc' ? av - bv : bv - av;
    });

    this.filteredExpenses = result;
    this.filteredTotal = result.reduce((sum, e) => sum + e.amount, 0);
  }

  /**
   * Navigate to edit form for an expense
   */
  editExpense(id: string): void {
    this.router.navigate(['/expenses/edit', id]);
  }

  /**
   * Open delete confirmation modal
   */
  confirmDelete(expense: Expense): void {
    this.expenseToDelete = expense;
    this.showDeleteModal = true;
  }

  /**
   * Cancel delete operation
   */
  cancelDelete(): void {
    this.expenseToDelete = null;
    this.showDeleteModal = false;
  }

  /**
   * Execute expense deletion
   */
  deleteExpense(): void {
    if (!this.expenseToDelete) return;

    this.isDeleting = true;
    this.expenseService
      .deleteExpense(this.expenseToDelete.id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          if (response.success) {
            // Remove from local array without refetching
            this.expenses = this.expenses.filter((e) => e.id !== this.expenseToDelete!.id);
            this.applyFilters();
            this.toastService.success('Expense deleted successfully');
          }
          this.isDeleting = false;
          this.cancelDelete();
        },
        error: (err) => {
          this.toastService.error('Failed to delete expense: ' + err.message);
          this.isDeleting = false;
        },
      });
  }

  /**
   * Toggle sort order for a column
   */
  toggleSort(field: string): void {
    if (this.sortBy === field) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = field;
      this.sortOrder = 'desc';
    }
    this.applyFilters();
  }

  getCategoryIcon(category: string): string {
    return CATEGORY_META[category as keyof typeof CATEGORY_META]?.icon || '📦';
  }

  getCategoryColor(category: string): string {
    return CATEGORY_META[category as keyof typeof CATEGORY_META]?.color || '#9ca3af';
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric',
    });
  }
}
