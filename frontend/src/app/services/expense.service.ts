// src/app/services/expense.service.ts
// Angular service for all HTTP communication with the Express.js backend
// This is the "Service Layer" in MVC — handles data fetching and business logic

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import {
  Expense,
  CreateExpenseDto,
  ApiResponse,
  ExpenseStats,
  ExpenseFilters,
} from '../models/expense.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root', // Singleton service available app-wide
})
export class ExpenseService {
  // Base URL for all API calls — configured in environment files
  private readonly apiUrl = `${environment.apiUrl}/expenses`;

  constructor(private http: HttpClient) {}

  /**
   * GET /api/expenses — Retrieve all expenses with optional filters
   * @param filters Optional query parameters (date range, category, sort)
   */
  getExpenses(filters?: ExpenseFilters): Observable<ApiResponse<Expense[]>> {
    let params = new HttpParams();

    // Add filters to query params if provided
    if (filters?.startDate) params = params.set('startDate', filters.startDate);
    if (filters?.endDate) params = params.set('endDate', filters.endDate);
    if (filters?.category) params = params.set('category', filters.category);
    if (filters?.sortBy) params = params.set('sortBy', filters.sortBy);
    if (filters?.order) params = params.set('order', filters.order);

    return this.http
      .get<ApiResponse<Expense[]>>(this.apiUrl, { params })
      .pipe(catchError(this.handleError));
  }

  /**
   * GET /api/expenses/:id — Retrieve a single expense by ID
   * @param id MongoDB ObjectId string
   */
  getExpenseById(id: string): Observable<ApiResponse<Expense>> {
    return this.http
      .get<ApiResponse<Expense>>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  /**
   * GET /api/expenses/stats — Get dashboard statistics
   */
  getStats(): Observable<ApiResponse<ExpenseStats>> {
    return this.http
      .get<ApiResponse<ExpenseStats>>(`${this.apiUrl}/stats`)
      .pipe(catchError(this.handleError));
  }

  /**
   * POST /api/expenses — Create a new expense
   * @param expense Data for the new expense
   */
  createExpense(expense: CreateExpenseDto): Observable<ApiResponse<Expense>> {
    return this.http
      .post<ApiResponse<Expense>>(this.apiUrl, expense)
      .pipe(catchError(this.handleError));
  }

  /**
   * PUT /api/expenses/:id — Update an existing expense
   * @param id MongoDB ObjectId of the expense to update
   * @param expense Updated expense data
   */
  updateExpense(id: string, expense: Partial<CreateExpenseDto>): Observable<ApiResponse<Expense>> {
    return this.http
      .put<ApiResponse<Expense>>(`${this.apiUrl}/${id}`, expense)
      .pipe(catchError(this.handleError));
  }

  /**
   * DELETE /api/expenses/:id — Delete an expense
   * @param id MongoDB ObjectId of the expense to delete
   */
  deleteExpense(id: string): Observable<ApiResponse<{ id: string }>> {
    return this.http
      .delete<ApiResponse<{ id: string }>>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  /**
   * Global HTTP error handler
   * Transforms HTTP errors into user-friendly messages
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unexpected error occurred';

    if (error.status === 0) {
      // Network error or server not running
      errorMessage = 'Cannot connect to the server. Please ensure the backend is running.';
    } else if (error.status === 400) {
      // Validation error from backend
      errorMessage = error.error?.message || 'Invalid data provided';
    } else if (error.status === 404) {
      errorMessage = 'Expense not found';
    } else if (error.status === 500) {
      errorMessage = 'Server error. Please try again later.';
    } else if (error.error?.message) {
      errorMessage = error.error.message;
    }

    console.error('API Error:', error);
    return throwError(() => new Error(errorMessage));
  }
}
