import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  email = '';
  password = '';
  role = '';

  constructor(private auth:AuthService,private router:Router) {}

  onRegister() {
    this.auth.register(this.email,this.password,this.role)
    .subscribe({
      next: (res:any) => {
        alert('Registration Succesfull');
        this.router.navigate(['/login']);
      },
      error: (err) => alert('Registration failed!' + err.error)
    });
  }  
}
