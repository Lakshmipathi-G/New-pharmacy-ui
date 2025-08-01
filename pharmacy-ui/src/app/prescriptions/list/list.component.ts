import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Prescription } from '../prescriptions.model';

@Component({
  selector: 'app-prescription-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './list.component.html'
})
export class ListComponent implements OnInit {
  prescriptions: Prescription[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetch();
  }

  fetch() {
    this.http.get<Prescription[]>('/api/Prescriptions').subscribe(data => {
      this.prescriptions = data;
    });
  }

  updateStatus(id: number, status: string) {
    this.http.put(`/api/Prescriptions/${id}/status`, { status }).subscribe(() => {
      alert('Status updated');
      this.fetch();
    });
  }
}
