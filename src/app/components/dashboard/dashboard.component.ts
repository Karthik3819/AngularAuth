import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {

  userName : string | null = null;

  constructor(private auth:AuthService,private router:Router,private http: HttpClient) {}

  ngOnInit(): void {
    this.userName = this.auth.getUserName();
  }

  goToAdmin() {
    this.http.get('https://localhost:7247/api/secure/admin').subscribe({
      next: res => {
        console.log('Admin access confirmed:', res);
        this.router.navigate(['/admin']);
      },
      error: err => {
        console.error('Access denied or error:', err);
      }
    });
  }
  

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
