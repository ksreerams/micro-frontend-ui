import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginService } from '../../services/login-service';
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
  styleUrl: './login-component.css',
})
export class LoginComponent {

  public title: string = 'Login with Your Credentials';

  private formBuilder = inject(FormBuilder);
  constructor(private authService: AuthService, private router: Router) { }

  username: string = '';
  password: string = '';
  errorMessage: string = '';

  loginFormGroup = this.formBuilder.group({
    username: ['', Validators.required],
   // email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  nextId = 4;

  onLogin(): void {
    const success = this.authService.login(this.username, this.password);
    if (success) {
      this.router.navigate(['/dashboard']);
    } else {
      this.errorMessage = 'Invalid username or password';
      this.router.navigate
    }
  }

  dataSource = new MatTableDataSource<RowData>([
    { id: 1, name: 'Goal 1 ', value: 'Achieve 100% test coverage' },
    { id: 2, name: 'Goal 2 ', value: 'Implement CI/CD pipeline' },
    { id: 3, name: 'Goal 3 ', value: 'Optimize application performance' } 
  ])

  addRow() {
    alert("Adding new row");
    const newRow: RowData = {id:0, name:'', value:''}
    const data = this.dataSource.data;
    data.push(newRow);
    this.dataSource.data = [...data]; // refresh table

  }

  displayedColumns: string[] = ['id', 'name', 'value'];

  removeRow(index: number) {
    const data = this.dataSource.data;
    data.splice(index, 1);
    this.dataSource.data = [...data]; // refresh table
  }


}

interface RowData {
  id: number;
  name: string;
  value: string;
}