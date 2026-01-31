import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  constructor(private _HttpClient: HttpClient) {}
  AddToCart(id: any): Observable<any> {
    return this._HttpClient.post(`/api/Cart/AddToCart?bookId=${id}` , {});
  }

  basketBooks(): Observable<any> {
    return this._HttpClient.get('/api/Cart/GetUserCart');
  }

  updateBasket(items: any): Observable<any> {
    return this._HttpClient.put(`/api/Cart/UpdateQuantity`, items);
  }

  deleteItem(bookItem: any): Observable<any> {
    return this._HttpClient.delete(`/api/Cart/DeleteFromCart?bookId=${bookItem}`);
  }

  Payment(basketData:any):Observable<any> {
    return this._HttpClient.post(`/api/Payment` , basketData);
  }

  private cartItemCountSubject = new BehaviorSubject<number>(0); 
  cartItemCount$ = this.cartItemCountSubject.asObservable(); 

  updateCartItemCount(count: number) {
    this.cartItemCountSubject.next(count);
  }
}
