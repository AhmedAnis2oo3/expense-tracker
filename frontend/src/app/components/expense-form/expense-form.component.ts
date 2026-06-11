// src/app/components/expense-form/expense-form.component.ts
// Expense Form View Controller — handles Add and Edit operations
// Uses Angular Reactive Forms for client-side validation

import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ExpenseService } from '../../services/expense.service';
import { ToastService } from '../../services/toast.service';
import { EXPENSE_CATEGORIES } from '../../models/expense.model';

@Component({
  selector: 'app-expense-form',
  templateUrl: './expense-form.component.html',
})
export class ExpenseFormComponent implements OnInit, OnDestroy {
  expenseForm: FormGroup;

  // Mode: 'add' or 'edit'
  isEditMode = false;
  expenseId: string | null = null;

  // Loading states
  isLoading = false;     // Submitting the form
  isLoadingData = false; // Loading expense data for edit

  categories = EXPENSE_CATEGORIES;

  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private expenseService: ExpenseService,
    private toastService: ToastService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    // Initialize form with validators
    this.expenseForm = this.fb.group({
      title: [
        '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(100),
        ],
      ],
      amount: [
        '',
        [
          Validators.required,
          Validators.min(0.01),
          Validators.max(999999.99),
        ],
      ],
      category: ['', Validators.required],
      date: ['', Validators.required],
      description: ['', Validators.maxLength(500)],
    });
  }

  ngOnInit(): void {
    // Check if we're in edit mode (route has an ID param)
    this.expenseId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.expenseId;

    if (this.isEditMode && this.expenseId) {
      this.loadExpenseForEdit(this.expenseId);
    } else {
      // Set today's date as default for new expense
      const today = new Date().toISOString().split('T')[0];
      this.expenseForm.patchValue({ date: today });
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Load existing expense data for editing
   */
  loadExpenseForEdit(id: string): void {
    this.isLoadingData = true;

    this.expenseService
      .getExpenseById(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          if (response.success && response.data) {
            const expense = response.data;
            // Populate form with existing data
            this.expenseForm.patchValue({
              title: expense.title,
              amount: expense.amount,
              category: expense.category,
              date: expense.date.split('T')[0], // Format for date input
              description: expense.description || '',
            });
          }
          this.isLoadingData = false;
        },
        error: (err) => {
          this.toastService.error('Failed to load expense: ' + err.message);
          this.isLoadingData = false;
          this.router.navigate(['/expenses']);
        },
      });
  }

  /**
   * Handle form submission — create or update expense
   */
  onSubmit(): void {
    // Mark all fields as touched to show validation errors
    this.expenseForm.markAllAsTouched();

    if (this.expenseForm.invalid) return;

    this.isLoading = true;

    const formData = {
      ...this.expenseForm.value,
      amount: parseFloat(this.expenseForm.value.amount),
      date: new Date(this.expenseForm.value.date).toISOString(),
    };

    const request$ = this.isEditMode && this.expenseId
      ? this.expenseService.updateExpense(this.expenseId, formData)
      : this.expenseService.createExpense(formData);

    request$.pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        if (response.success) {
          this.toastService.success(
            this.isEditMode ? 'Expense updated successfully!' : 'Expense added successfully!'
          );
          this.router.navigate(['/expenses']);
        }
        this.isLoading = false;
      },
      error: (err) => {
        this.toastService.error(err.message);
        this.isLoading = false;
      },
    });
  }

  /**
   * Navigate back without saving
   */
  cancel(): void {
    this.router.navigate(['/expenses']);
  }

  // ---- Form control getters for template access ----
  get title(): AbstractControl { return this.expenseForm.get('title')!; }
  get amount(): AbstractControl { return this.expenseForm.get('amount')!; }
  get category(): AbstractControl { return this.expenseForm.get('category')!; }
  get date(): AbstractControl { return this.expenseForm.get('date')!; }
  get description(): AbstractControl { return this.expenseForm.get('description')!; }

  /**
   * Check if a field has validation errors to display
   */
  hasError(field: AbstractControl): boolean {
    return field.invalid && (field.dirty || field.touched);
  }
}
