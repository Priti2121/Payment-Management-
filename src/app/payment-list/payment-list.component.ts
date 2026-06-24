import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaymentService } from '../services/payment.service';

@Component({
  selector: 'app-payment-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment-list.component.html',
  styleUrl: './payment-list.component.css'
})
export class PaymentListComponent implements OnInit {

  paymentList: any[] = [];

  payment = {
    id: 0,
    cardOwnerName: '',
    cardNumber: '',
    expirationsDate: '',
    securityCode: ''
  };

  constructor(private service: PaymentService) { }

  ngOnInit(): void {
    this.getPayments();
  }

  getPayments() {
    this.service.getPayments().subscribe({
      next: (res: any[]) => {
        this.paymentList = res;
      }
    });
  }

  save() {

    if (this.payment.id == 0) {

      this.service.addPayment(this.payment)
        .subscribe(() => {
          this.getPayments();
          this.resetForm();
        });

    } else {

      this.service.updatePayment(
        this.payment.id,
        this.payment
      ).subscribe(() => {
        this.getPayments();
        this.resetForm();
      });
    }
  }

  edit(item: any) {
    this.payment = { ...item };
  }

  delete(id: number) {
    if (confirm('Delete this payment?')) {
      this.service.deletePayment(id)
        .subscribe(() => {
          this.getPayments();
        });
    }
  }

  resetForm() {
    this.payment = {
      id: 0,
      cardOwnerName: '',
      cardNumber: '',
      expirationsDate: '',
      securityCode: ''
    };
  }
}