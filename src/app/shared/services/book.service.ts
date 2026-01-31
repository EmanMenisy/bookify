import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  constructor(private _HttpClient: HttpClient) {}

  getallBooks(payload?:any): Observable<any> {

    return this._HttpClient.get('/api/Book/getBooks' , {params: payload});
  }

  
  getBookById(id: any): Observable<any> {
    return this._HttpClient.get(`/api/book/GetBookById?id=${id}`);
  }



}
