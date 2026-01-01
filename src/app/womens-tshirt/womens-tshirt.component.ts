import { Component } from '@angular/core';
import { ProductsService } from '../home/components/products/products.service';
import { ProductListItem } from '../home/components/products/products.type';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-womens-tshirt',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './womens-tshirt.component.html',
  styleUrl: './womens-tshirt.component.scss'
})
export class WomensTshirtComponent {
 products: ProductListItem[] = [];

  constructor(private productsService: ProductsService) {}

  ngOnInit(): void {
    this.productsService.getWomensTshirts().subscribe({
      next: (data) => (this.products = data),
      error: (err) => console.error('Error fetching products:', err)
    });
  }

  addToWishlist(name: string): void {
    this.productsService.addToWishlist(name).subscribe({
      next: (response) => {
       // this.snackBar.open('Added to wishlist!', 'Close', { duration: 2000 });
        console.log("item"+name); 
      },
      error: (error) => {
       // this.snackBar.open('Failed to add to wishlist.', 'Close', { duration: 2000 });
        console.error('Wishlist error:', error);
      }
    });
  }
}
