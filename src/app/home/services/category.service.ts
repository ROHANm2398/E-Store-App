import { Injectable } from '@angular/core';
import { Category } from '../types/category.type';
import { categories } from '../sampleData/categories.data';
import { Observable } from 'rxjs/internal/Observable';
import { HttpClient } from '@angular/common/http';
import { APIs } from '../../APIs';


@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  constructor(private http: HttpClient) { }

  getAllCategories(): Category[] {
    return  categories;
  }

   getWishListCount(): Observable<number> {
    return this.http.get<number>(APIs.WISHLIST_COUNT);
  }
}
