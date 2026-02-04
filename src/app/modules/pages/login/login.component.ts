import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MessageService } from 'primeng/api';
import { Router } from '@angular/router';
import { AuthService } from '../../share/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  providers: [MessageService, AuthService],
  imports: [CommonModule, ReactiveFormsModule],
})
export class LoginComponent {
  loginForm: FormGroup;
  formSubmitted = false;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]], // Email validations
      password: ['', [Validators.required, Validators.minLength(6)]], // Password validations
    });
  }

  public onSubmit() {
    this.formSubmitted = true;
    this.errorMessage = null;

    if (this.loginForm.valid) {
      const { email, password } = this.loginForm.value;
      this.authService
        .login(email, password)
        .then((user) => {
          console.log('Login successful');
          console.log(user);
          if (user) {
            this.router.navigate(['/register']);
          }
        })
        .catch((error) => {
          console.error('Login error:', error);
          this.errorMessage = this.getErrorMessage(error.code);
        });
    } else {
      console.log('Form is invalid');
    }
  }

  public getErrorMessage(_errorCode: string): string {
    return 'Hubo un error. Inténtalo más tarde.';
  }
}
