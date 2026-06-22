import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../services/auth.service';
import { LoginRequest } from '../models/login-request.model';
import { LoginResponse } from '../models/login-response.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  nombreUsuario: string = '';
  password: string = '';
  mensajeError: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  iniciarSesion(): void {
    this.mensajeError = '';

    if (!this.nombreUsuario || !this.password) {
      this.mensajeError = 'Debe ingresar usuario y contraseña';
      return;
    }

    const request: LoginRequest = {
      nombreUsuario: this.nombreUsuario,
      password: this.password
    };

    this.authService.login(request).subscribe({
      next: (response: LoginResponse) => {
        if (response.exito) {
          this.authService.guardarSesion(
            response.nombreUsuario,
            response.nombreCompleto
          );

          this.router.navigate(['/home']);
        } else {
          this.mensajeError = response.mensaje;
        }
      },
      error: (error: any) => {
        if (error.error && error.error.mensaje) {
          this.mensajeError = error.error.mensaje;
        } else {
          this.mensajeError = 'Error al iniciar sesión';
        }
      }
    });
  }
}