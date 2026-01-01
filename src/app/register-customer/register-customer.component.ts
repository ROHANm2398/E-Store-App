import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ProductsService } from '../home/components/products/products.service';

@Component({
  selector: 'app-register-customer',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './register-customer.component.html',
  styleUrl: './register-customer.component.scss'
})
export class RegisterCustomerComponent {
  
  products: any;
  constructor(private fb: FormBuilder,
    private productService: ProductsService
  ){}
 registerForm = this.fb.group({
  name: [''],
  lastname: [''],
  phonenumber: [''],
  address: [''],
  gender: [''],
  username:[''],
  password:['']
});


  onSubmit(){

    const formData = {
      firstName:this.registerForm.value.name,
      lastName:this.registerForm.value.lastname,
      phoneNumber:this.registerForm.value.phonenumber,
      address:this.registerForm.value.address,
      gender:this.registerForm.value.gender,
      username:this.registerForm.value.username,
      password:this.registerForm.value.password,

    }
 this.productService.putNewMember(formData).subscribe({
  error: (err) => console.error('Error registering member:', err)
});

    
  };
}
