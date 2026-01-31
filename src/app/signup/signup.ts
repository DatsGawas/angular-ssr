import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, HttpClientModule],
  templateUrl: './signup.html',
  styleUrl: './signup.scss',
})
export class Signup {
  signupForm: FormGroup;

  constructor(private fb: FormBuilder, 
    private http: HttpClient) {
    this.signupForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    if (this.signupForm.valid) {
      this.http.post('/api/users', this.signupForm.value).subscribe({
        next: (response) => {
          // Handle successful signup (e.g., show message, redirect)
          console.log('Signup successful', response);
         // this._router.navigate(['/dashboard']);
        },
        error: (error) => {
          // Handle error (e.g., show error message)
          console.error('Signup error', error);
        }
      });
    }
  }
}
