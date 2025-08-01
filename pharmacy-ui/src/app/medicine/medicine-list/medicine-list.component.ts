import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Medicine } from '../medicine.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-medicine-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './medicine-list.component.html'
})
export class MedicineListComponent implements OnInit {
  medicines: Medicine[] = [];
  apiUrl = 'https://smartpharmacy-api-c6afh6cefggda7g8.canadacentral-01.azurewebsites.net/api/Medicine'; // Replace with your backend URL

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.fetchMedicines();
  }

  fetchMedicines() {
    this.http.get<Medicine[]>(this.apiUrl).subscribe(data => {
      this.medicines = data;
    });
  }

  deleteMedicine(id: number) {
    if (confirm('Are you sure you want to delete this medicine?')) {
      this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => {
        this.fetchMedicines();
      });
    }
  }

  editMedicine(med: Medicine) {
    this.router.navigate(['/medicines/form'], { state: { medicine: med } });
  }

  addNew() {
    this.router.navigate(['/medicines/form']);
  }
}
