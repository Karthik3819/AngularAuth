import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent  {
  username = '';
  password = '';

  constructor(private auth:AuthService, private router:Router,private http: HttpClient) {}
  
  login() {
    this.auth.login(this.username,this.password)
    .subscribe({
      next: (res:any) => {
        localStorage.setItem('token', res.token.accessToken);
        localStorage.setItem('refreshtoken', res.token.refreshToken);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => alert('Login failed!' + err.error)
    });
  }



}
