import { Component, OnInit } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faIcons, faSearch, faUser, faUserCircle, faHeart, faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import { MatDialog } from '@angular/material/dialog';
import { LogoutDialogueComponent } from '../logout-dialogue/logout-dialogue.component';
import { Router } from '@angular/router';
import { CategoryService } from '../home/services/category.service';
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [FontAwesomeModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit {
  faSearch = faSearch;
  faUserCircle = faUserCircle;
  faHeart = faHeart;
  faShoppingCart = faShoppingCart;
   wishlistCount = 3;
 constructor( private dialog: MatDialog,
  private router: Router,
  private categoryService: CategoryService
 ) {}

 ngOnInit(): void {
     
 this.categoryService.getWishListCount().subscribe({
  next: (count: number) => {
    this.wishlistCount = count;   // store backend response in variable
  },
  error: (err) => {
    console.error('Error fetching wishlist count:', err);
  }
});

 }

  openLogoutDialog() {
    this.dialog.open(LogoutDialogueComponent, {
      width: '300px',
      height: '180px',
     // position: { top: '20px', right: '20px' } 
    });
  }

  navigateToAbout() {
  this.router.navigate(['/home/about']);
}
}
