import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { provideNgxMask } from 'ngx-mask';
import { AppComponent } from './app.component';
import { LoginComponent } from './login.component';
import { CadastroComponent } from './cadastro.component';

@NgModule({
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    HttpClientModule,
    AppComponent,
    LoginComponent,
    CadastroComponent
  ],
  providers: [provideNgxMask()],
  bootstrap: [AppComponent]
})

export class AppModule { }