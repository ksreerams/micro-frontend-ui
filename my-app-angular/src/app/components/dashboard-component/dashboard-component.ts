import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-dashboard-component',
  imports: [CommonModule, MatTableModule, FormsModule, ReactiveFormsModule,
    MatIconModule, MatCardModule, MatFormFieldModule,
    MatInputModule, MatButtonModule],
  templateUrl: './dashboard-component.html',
  styleUrl: './dashboard-component.css',
  standalone: true
})
export class DashboardComponent implements OnInit {

  private formBuilder = inject(FormBuilder);

  form!: FormGroup;

  dataSource = new MatTableDataSource<FormGroup>();

  displayedColumns: string[] = ['name', 'age', 'actions'];

  constructor() {
    this.form = this.formBuilder.group({
      // FormArray to hold dynamic rows
      rows: this.formBuilder.array([])
    });
  }

  ngOnInit(): void {
    // Initialize with one row
    //this.addRow();
    this.addRow({ name: 'Ram', age: 25 });
  }
  // Getter for rows FormArray
  get rows() {
    return this.form.get('rows') as FormArray;
  }

  // Add a new row
  addRow(defaults: any = null) {
    console.log('Adding row');
    const row = this.formBuilder.group({
      name: [defaults?.name || '', Validators.required],
      age: [defaults?.age || '', Validators.required],
      isEdit: [true] // New rows start in edit mode
    });

    this.rows.push(row);
    //this.dataSource.data = this.rows.controls;
    this.dataSource.data = this.rows.controls as FormGroup[];
  }

 // Enter edit mode
  editRow(index: number) {
    console.log('Editing row at index: ', index);
    this.rows.at(index).get('isEdit')?.setValue(true);
  }

  // Save changes
  saveRow(index: number) {
    const row = this.rows.at(index);
    console.log('Saving row: ', row.value);
    if (row.valid) {
      row.get('isEdit')?.setValue(false);
    }
  }

  // Remove a row
  removeRow(index: number) {
    if (this.rows.length === 1) return;
    console.log('Removing row at index: ', index);
    this.rows.removeAt(index);
    this.dataSource.data = this.rows.controls as FormGroup[];
  }

  // Submit form
  submit() {
    console.log('Submitting form: ', this.form.value);
    if (this.form.valid) {
      console.log(this.form.value.rows);
    } else {
      console.log('Form is invalid');
    }
  }
}
