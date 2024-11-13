import { Component } from '@angular/core';
import { LoginService } from '../../services/login.service';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private loginService: LoginService, private userService: UserService, private router: Router) {}

  onLogin(): void {
    this.loginService.login(this.username, this.password).subscribe({
      next: () => {
        const userId = Number(localStorage.getItem('id'));
        this.userService.getUserById(userId).subscribe({
          next: (user) => {
            if (user.role === 'ADMIN') {
              this.router.navigate(['/users']);
            } else {
              this.router.navigate(['/restricted']);
            }
          },
          error: (err) => {
            console.error('Failed to fetch user details', err);
            this.errorMessage = 'Failed to load user data.';
          }
        });
      },
      error: (err) => {
        this.errorMessage = 'Invalid credentials. Please try again.';
      }
    });
  }
}
