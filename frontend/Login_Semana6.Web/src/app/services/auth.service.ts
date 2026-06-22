import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { LoginRequest } from '../models/login-request.model';
import { LoginResponse } from '../models/login-response.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'https://localhost:7000/api/auth';

  constructor(private http: HttpClient) { }

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, request);
  }

  validarSesion(nombreUsuario: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/validar-sesion/${nombreUsuario}`);
  }

  guardarSesion(nombreUsuario: string, nombreCompleto: string): void {
    localStorage.setItem('nombreUsuario', nombreUsuario);
    localStorage.setItem('nombreCompleto', nombreCompleto);
  }

  obtenerNombreUsuario(): string | null {
    return localStorage.getItem('nombreUsuario');
  }

  obtenerNombreCompleto(): string | null {
    return localStorage.getItem('nombreCompleto');
  }

  estaLogueado(): boolean {
    return localStorage.getItem('nombreUsuario') !== null;
  }

  cerrarSesion(): void {
    localStorage.removeItem('nombreUsuario');
    localStorage.removeItem('nombreCompleto');
  }
}