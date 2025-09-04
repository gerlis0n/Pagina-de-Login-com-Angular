import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { NgxMaskDirective } from 'ngx-mask';
import { MatCardModule } from '@angular/material/card';
import { MatBadgeModule } from '@angular/material/badge';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.component.html',
  styleUrls: ['./cadastro.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NgxMaskDirective,
    MatCardModule,
    MatBadgeModule,
    MatIconModule,
    MatButtonModule,
    MatDividerModule
  ]
})
export class CadastroComponent {
  userForm: FormGroup;
  submitted = false;
  apiResponse: any;
  totalErrors = 0;
  loading = false;

  constructor(private fb: FormBuilder, private http: HttpClient){
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.minLength(10)]],
      password: ['', [Validators.required, this.strongPasswordValidator]]
    });
    this.userForm.statusChanges.subscribe(() => {
      this.updateErrorCount();
    });
  }

  updateErrorCount() {
    this.totalErrors = Object.keys(this.userForm.controls)
      .filter(key => this.userForm.get(key)?.errors)
      .length;
  }

  strongPasswordValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if(!value) return null;
    const hasUpperCase = /[A-Z]/.test(value);
    const hasLowerCase = /[a-z]/.test(value);
    const hasNumbers = /[0-9]/.test(value);
    return hasUpperCase && hasLowerCase && hasNumbers ? null : {weakPassword: true};
  }

  onSubmit() : void{
    this.submitted = true;
    if(this.userForm.valid){
      this.loading = true;
      this.http.post('https://jsonplaceholder.typicode.com/posts', this.userForm.value).subscribe({
        next: (response) => {
          this.apiResponse = response;
          this.loading = false;
        },
        error: (error) => {
          this.loading = false;
          console.error('Erro de API', error);
        }
      });
    }
  }
  get f(){
    return this.userForm.controls;
  }
}
