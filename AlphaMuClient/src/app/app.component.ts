import { CommonModule } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  readonly minYear = 1886;
  readonly maxYear = 2100;
  readonly maxTextLength = 50;

  vehicles: Vehicle[] = [];
  isLoading = false;
  isSaving = false;
  errorMessage = '';

  form: VehicleCreateRequest = {
    make: '',
    model: '',
    year: null
  };

  private readonly apiBaseUrl = 'https://localhost:7035';

  constructor(private readonly http: HttpClient) {}

  ngOnInit(): void {
    this.loadVehicles();
  }

  loadVehicles(): void {
    this.errorMessage = '';
    this.isLoading = true;

    this.http
      .get<Vehicle[]>(`${this.apiBaseUrl}/vehicles`)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (vehicles) => {
          this.vehicles = vehicles;
        },
        error: (error) => {
          this.errorMessage = this.getErrorMessage(error);
        }
      });
  }

  addVehicle(form: NgForm): void {
    if (form.invalid || this.isSaving) {
      return;
    }

    const payload: VehicleCreateRequest = {
      make: this.form.make.trim(),
      model: this.form.model.trim(),
      year: this.form.year === null ? null : Number(this.form.year)
    };

    if (!payload.make || !payload.model || payload.year === null) {
      this.errorMessage = 'Please provide a make, model, and year.';
      return;
    }

    this.errorMessage = '';
    this.isSaving = true;

    this.http
      .post<Vehicle>(`${this.apiBaseUrl}/vehicles`, payload)
      .pipe(finalize(() => (this.isSaving = false)))
      .subscribe({
        next: () => {
          this.resetForm(form);
          this.loadVehicles();
        },
        error: (error) => {
          this.errorMessage = this.getErrorMessage(error);
        }
      });
  }

  private resetForm(form: NgForm): void {
    this.form = { make: '', model: '', year: null };
    form.resetForm(this.form);
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) {
        return 'Unable to reach the API. Make sure the API is running.';
      }

      return `Request failed (${error.status}). ${error.statusText || 'Please try again.'}`;
    }

    return 'Something went wrong. Please try again.';
  }
}

interface Vehicle {
  make: string;
  model: string;
  year: number;
}

interface VehicleCreateRequest {
  make: string;
  model: string;
  year: number | null;
}
