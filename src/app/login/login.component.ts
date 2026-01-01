import { Component } from '@angular/core';
import { FormBuilder, FormGroup, NgModel, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { DemoServiceService } from '../services/demo-service.service';
import { Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule,FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  loginForm!: FormGroup;
  constructor(private demoService: DemoServiceService, private router: Router, private fb: FormBuilder,) { }
  // username = '';
  // password = '';

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }
  onLogin() {
    if (this.loginForm.invalid) {
      return;
    }
    // Add real login logic here
    const loginData = {
      username: this.loginForm.value.username,
      password: this.loginForm.value.password
    };

    // Call postLoginMethod from the service and subscribe to it
    this.demoService.postLoginMethod(loginData).subscribe(
      response => {
        if (response && response.status >= 200 && response.status < 300) {
          // If status is in the 200-series, navigate to home route
           const token = response.body?.token 

      if (token) {
        localStorage.setItem('token', token);
        console.log('Token stored in localStorage.');
        console.log(localStorage.getItem('token'))
      } else {
        console.warn('Token not found in response.');
      }
          console.log('Login successful:', response);
          this.router.navigate(['/home']);
        }
      },
      error => {
        // Handle error case here
        console.error('Login failed:', error);
      }
    );
  }

  goToRegister() {
  this.router.navigate(['/register']);
}
  }

