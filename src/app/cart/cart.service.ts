import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private baseUrl = 'https://dummyjson.com/carts';

  constructor(private http: HttpClient) {}

  getAllCarts(): Observable<any> {
    return this.http.get(this.baseUrl);
  }

  getCartById(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}`);
  }
}
