import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-prescription-upload',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './upload.component.html'
})
export class UploadComponent {
  selectedFile?: File;
  customerName = '';

  constructor(private http: HttpClient, private router: Router) {}

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  upload() {
    if (!this.selectedFile || !this.customerName) {
      alert('Please enter name and select a file');
      return;
    }

    const formData = new FormData();
    formData.append('file', this.selectedFile);
    formData.append('customerName', this.customerName);

    this.http.post('/api/Prescriptions/upload', formData).subscribe(() => {
      alert('Prescription uploaded!');
      this.router.navigate(['/']);
    });
  }
}
