import { Injectable } from '@angular/core';
import { ProductListItem } from './products.type';
//import { products } from './products.data';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root' // This registers the service globally
})
export class ProductsService {
  // getProductsList(): ProductListItem[] {
  //   return products;
  // }

  private apiUrl = 'http://localhost:8081'; // Your backend endpoint

  constructor(private http: HttpClient) {}

  getMensTshirts(): Observable<ProductListItem[]> {
  return this.http.get<ProductListItem[]>(this.apiUrl+`/api/products/subcategory/1`);
}

getWomensTshirts(): Observable<ProductListItem[]> {
  return this.http.get<ProductListItem[]>(this.apiUrl+`/api/products/subcategory/2`);
}

 putNewMember(memberData: any) {
  return this.http.put(this.apiUrl+`/register`, memberData);
}

addToWishlist(productName: any) {
    return this.http.post(this.apiUrl + `/api/products/addToWishlist/${(productName)}`, {});
}

}
