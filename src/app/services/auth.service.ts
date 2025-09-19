import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Observable } from 'rxjs';
import { AuthResponse } from '../models/auth-response';
import { jwtDecode } from 'jwt-decode';
import { JwtPayload } from '../models/jwt-payload';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'https://localhost:7247/api/auth';

  constructor(private http: HttpClient, private router: Router, private jwtHelper: JwtHelperService) { }

  login(email: string, password: string) {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, { email, password });
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshtoken');
    this.router.navigate(['/login']);
  }

  saveTokens(tokens: any){
    localStorage.setItem('token',tokens.accessToken);
    localStorage.setItem('refreshtoken',tokens.refreshToken);
  }

  getToken() {
    return localStorage.getItem('token');
  }

  isAuthenticated() :boolean {
    const token = this.getToken();
    return token!= null && !this.jwtHelper.isTokenExpired(token);
  }

  getUserRole() : string| null {
    var token = this.getToken();
    if(!token) return null;
    const decoded = this.jwtHelper.decodeToken(token);
    return  decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"]  || null;
  }

  getUserName():string| null {
      const token = localStorage.getItem('token');
      if(!token) return null;

      try {
          const decoded = jwtDecode<JwtPayload>(token);
          return decoded.unique_name || null;
      }
      catch(e) {
        return null;
      }
  }

  register(email: string, password: string,role:string) {
    return this.http.post<any>(`${this.baseUrl}/register`, { email, password,role});
  }

  refreshToken() : Observable<any> {
    const refreshToken = localStorage.getItem('refreshtoken') || '""';
    console.log(refreshToken);
    return this.http.post<any>(`${this.baseUrl}/refresh`,{RefreshToken: refreshToken});
  }


}
