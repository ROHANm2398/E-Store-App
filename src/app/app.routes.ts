import { Routes } from '@angular/router';
import { APIs } from './APIs';
import { HomeComponent } from './home/home.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { LoginComponent } from './login/login.component';
import { MensTshirtComponent } from './mens-tshirt/mens-tshirt.component';
import { ProductsComponent } from './home/components/products/products.component';
import { RouterOutlet } from '@angular/router';
import { WomensTshirtComponent } from './womens-tshirt/womens-tshirt.component';
import { RegisterCustomerComponent } from './register-customer/register-customer.component';
import { AboutUsComponent } from './about-us/about-us.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterCustomerComponent },

  {
    path: APIs.BASE_URL, //  'home'
    component: HomeComponent,
    children: [
      { path: '', component: ProductsComponent }, // /home
      { path: 'mens/tshirts', component: MensTshirtComponent }, // /home/mens/tshirts
      { path: 'women/tshirts', component: WomensTshirtComponent },
       { path: 'about', component: AboutUsComponent },
      
    ]
  },

  { path: '**', component: NotFoundComponent }
];
