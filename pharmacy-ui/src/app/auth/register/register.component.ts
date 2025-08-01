import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  registerData = {
    username: '',
    password: '',
    role: ''
  };

  constructor(private http: HttpClient, private router: Router) {}

  onRegister() {
    this.http.post<any>('https://smartpharmacy-api-c6afh6cefggda7g8.canadacentral-01.azurewebsites.net/api/Auth/register', this.registerData).subscribe({
      next: (res) => {
        alert('Registration successful! Please login.');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        alert('Registration failed: ' + err.error.message);
      }
    });
  }
}
