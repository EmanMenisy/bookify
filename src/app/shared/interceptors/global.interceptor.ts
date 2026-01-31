import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environments/environment.development';

export const globalInterceptor: HttpInterceptorFn = (req, next) => {

  var baseUrl = environment.baseUrl
  var Token = localStorage.getItem('UserToken')

   const myReq = req.clone({
    url: baseUrl + req.url,
    setHeaders: Token
      ? { Authorization: `Bearer ${Token}` }
      : {},
  });
  return next(myReq)
};
