import { HttpClient,HttpClientModule, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { APIs } from '../APIs';
import { environment } from '../../../environments';

@Injectable({
  providedIn: 'root'
})
export class DemoServiceService {

  
  constructor(private http: HttpClient) { }

  postLoginMethod(formData: any): Observable<HttpResponse<any>> {
    const apiUrl = environment.apiBaseUrl + APIs.LOGIN_ENDPOINT;
  
    return this.http.post<any>(apiUrl, formData, { observe: 'response' });
  }
  

}
