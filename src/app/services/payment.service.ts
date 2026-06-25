import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  readonly baseURL = 'https://paymentapi-09qk.onrender.com/api/Payment'

  constructor(private http: HttpClient) { }

  getPayments(): Observable<any[]> {
    return this.http.get<any[]>(this.baseURL);
  }

  addPayment(payment: any) {
    return this.http.post(this.baseURL, payment);
  }

  updatePayment(id: number, payment: any) {
    return this.http.put(`${this.baseURL}/${id}`, payment);
  }

  deletePayment(id: number) {
    return this.http.delete(`${this.baseURL}/${id}`);
  }
}