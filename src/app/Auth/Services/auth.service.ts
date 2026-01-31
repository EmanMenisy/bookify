import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private _http:HttpClient) { }

  Login(formLogin:any):Observable<any>{
    return this._http.post(`/api/User/Login`, formLogin);
  }

  Register(formRegister:any):Observable<any>{
    return this._http.post(`/api/User/Register`, formRegister);
  }

  forgetPassword(email:any):Observable<any>{
  return this._http.post(`/api/User/ForgotPassword`, email)
  }

  resetPassword(data:any):Observable<any>{
    return this._http.post(`/api/User/ResetPassword`, data)
  }

  changepassword(data:any):Observable<any>{
    return this._http.post(`/api/User/ChangePassword`,data)
  }

}
