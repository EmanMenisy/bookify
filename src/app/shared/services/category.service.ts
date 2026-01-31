import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  constructor(private _HttpClient:HttpClient) { }

  getAllCategory(payload?:any):Observable<any>{
   return this._HttpClient.get('/api/Category/getCategories' , {params: payload})}


   getCategoryById(id:any):Observable<any>{
    return this._HttpClient.get(`/api/Category/getCategoryById?id=${id}`)
   }
}
