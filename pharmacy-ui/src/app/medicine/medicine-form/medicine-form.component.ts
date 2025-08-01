import { Component } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Medicine } from '../medicine.model';

@Component({
  selector: 'app-medicine-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './medicine-form.component.html'
})
export class MedicineFormComponent {
  model: Medicine = {
    name: '',
    quantity: 0,
    expiryDate: ''
  };

  apiUrl = 'https://smartpharmacy-api-c6afh6cefggda7g8.canadacentral-01.azurewebsites.net/api/Medicine'; // Replace with actual backend

  constructor(
    private http: HttpClient,
    private router: Router,
    private location: Location
  ) {
    const nav = this.router.getCurrentNavigation();
    const med = nav?.extras?.state?.['medicine'];
    if (med) {
      this.model = { ...med };
    }
  }

  onSubmit() {
    if (this.model.id) {
      // Update
      this.http.put(`${this.apiUrl}/${this.model.id}`, this.model).subscribe(() => {
        this.router.navigate(['/medicines']);
      });
    } else {
      // Add
      this.http.post(this.apiUrl, this.model).subscribe(() => {
        this.router.navigate(['/medicines']);
      });
    }
  }

  cancel() {
    this.location.back();
  }
}
