import {
  HttpErrorResponse,
  HttpInterceptorFn
} from '@angular/common/http';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { inject, Injectable, Injector } from '@angular/core';
import { ToastService } from '../services/ToasterService';
import { catchError, Observable, throwError } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
 // const token = localStorage.getItem('token');
  //const injector = inject(Injector); // Inject Injector, not ToastrService directly
   // const toastr = inject(ToastrService); // 👈 safe injection
let authReq = request;
  if (typeof window !== 'undefined' && localStorage.getItem('token')) {
    const token = localStorage.getItem('token');
    authReq = request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      console.log("err" + error.status);
      if (error.status === 401) {
        console.log("inside error block");

        // Lazily get ToastrService to avoid circular DI
       // const toastService = toastr.get(ToastService);
       // toastr.error('Invalid username or password', 'Login Failed');
      }

      return throwError(() => error);
    })
  );
};
