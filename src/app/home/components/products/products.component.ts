import { Component } from '@angular/core';
import { ProductsService } from './products.service';
import { ProductListItem } from './products.type';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone:true,
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss'],
 imports:[CommonModule],
  providers: [ProductsService],
})
export class ProductsComponent {
  products: ProductListItem[] = [];

  constructor(productsService: ProductsService) {
    //this.products = productsService.getProductsList();
  }
}
