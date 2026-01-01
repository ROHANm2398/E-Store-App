import { Component } from '@angular/core';
import { faSearch, faUserCircle, faHeart, faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import { CategoryService } from '../home/services/category.service';
import { Category } from '../home/types/category.type';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-side-navigation',
  standalone: true,
  imports: [NgFor],
  templateUrl: './side-navigation.component.html',
  styleUrl: './side-navigation.component.scss'
})
export class SideNavigationComponent {
  categories: Category[] = [];
  constructor(categoryService: CategoryService) {
    this.categories = categoryService.getAllCategories();
  }

  getCategories(parentCategoryId?: number): Category[] {
    return this.categories.filter(
      (category) => category.parent_category_id === parentCategoryId
    );
  }
}

