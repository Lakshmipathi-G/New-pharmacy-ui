import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { OrderService } from '../order.service';
import { Order } from '../order.model';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-order-create',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './order-create.component.html'
})
export class OrderCreateComponent {
  order: Order = { medicineId: 0, quantity: 1 };

  constructor(private orderService: OrderService, private router: Router) {}

  submit() {
    this.orderService.create(this.order).subscribe(() => {
      alert('Order placed successfully');
      this.router.navigate(['/orders']);
    });
  }
}

