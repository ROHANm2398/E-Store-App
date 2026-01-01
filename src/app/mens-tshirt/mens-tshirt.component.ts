import { Component } from '@angular/core';
import { ProductsService } from '../home/components/products/products.service';
import { ProductListItem } from '../home/components/products/products.type';
import { CommonModule } from '@angular/common';

// export interface ProductListItem {
//   id: number;
//   name: string;
//   price: number;
//   imageUrl: string;
//   description: string;
//   stockQuantity: number;
// }
@Component({
  selector: 'app-mens-tshirt',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mens-tshirt.component.html',
  styleUrl: './mens-tshirt.component.scss'
})
export class MensTshirtComponent {
   products: ProductListItem[] = [];

  constructor(private productsService: ProductsService) {}

  ngOnInit(): void {
    this.productsService.getMensTshirts().subscribe({
      next: (data) => (this.products = data),
      error: (err) => console.error('Error fetching products:', err)
    });
  }
}
