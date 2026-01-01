import { Component } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { CatnavigationComponent } from "../catnavigation/catnavigation.component";
import { SideNavigationComponent } from "../side-navigation/side-navigation.component";
import { ProductsComponent } from "./components/products/products.component";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterOutlet,HeaderComponent, CatnavigationComponent, SideNavigationComponent, ProductsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
