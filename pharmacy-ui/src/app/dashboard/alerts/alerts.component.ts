import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alerts.component.html'
})
export class DashboardComponent implements OnInit {
  expiryAlerts: any[] = [];
  lowStockAlerts: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadAlerts();
  }

  loadAlerts() {
    const apiBase = 'https://smartpharmacy-api-c6afh6cefggda7g8.canadacentral-01.azurewebsites.net/api/Alerts';

    this.http.get<any[]>(`${apiBase}/expiry`).subscribe(data => {
      this.expiryAlerts = data;
    });

    this.http.get<any[]>(`${apiBase}/lowstock`).subscribe(data => {
      this.lowStockAlerts = data;
    });
  }
}
