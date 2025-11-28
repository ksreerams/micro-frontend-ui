import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';
import { inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableDataSource } from '@angular/material/table';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatIconModule } from '@angular/material/icon'; 

@Component({
  selector: 'app-login-component',
  standalone: true,
  imports: [CommonModule, MatTableModule, FormsModule, ReactiveFormsModule,
    MatIconModule, MatCardModule, MatFormFieldModule, 
    MatInputModule, MatButtonModule ],
  templateUrl: './login-component.html',
  styleUrls: ['./login-component.css'],
})
export class LoginComponent {

  public title: string = 'Login with Your Credentials';
  
  private formBuilder = inject(FormBuilder);
  
  hide = true;
  
  constructor(private authService: AuthService, private router: Router) {
   }

  username: string = '';
  password: string = '';
  errorMessage: string = '';

  loginFormGroup = this.formBuilder.group({
    username: ['', Validators.required],
   // email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  onLogin(): void {
    alert('Logging in user: ' + this.loginFormGroup.value.username);
    console.log(this.loginFormGroup.value.username);
    this.username = this.loginFormGroup.value.username || '';
    this.password = this.loginFormGroup.value.password || '';
    const success = this.authService.login(this.username, this.password);
    alert('Login success: ' + success);
    if (success) {
      this.router.navigateByUrl('/dashboard');
    } else {
      this.errorMessage = 'Invalid username or password';
      // keep user on login page and show error message
    }
  }

}

interface RowData {
  id: number;
  name: string;
  value: string;
}