import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FavouriteService {

  constructor(private _HttpClient:HttpClient) { }

  AddToFavourite(id:any):Observable<any>{
   return this._HttpClient.post(`/api/Favorite/AddToFav?_bookId=${id}` ,{})
  }

  getFavouriteBooks():Observable<any>{
    return this._HttpClient.get('/api/Favorite/GetFavorite')
  }

  deleteFavourite(id:any):Observable<any>{
    return this._HttpClient.delete(`/api/Favorite/DeleteItem?_bookId=${id}`)
  }

  


}
