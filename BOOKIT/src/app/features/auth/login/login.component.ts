import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  standalone: true,  
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  email: string = '';
  password: string = '';
 

  
  constructor(private router: Router) {}

  onLogin() {
    
     if (this.email && this.password) {
      alert('Registered Successfully!');
      this.router.navigate(['/home']); // Navigate to Home after register
    } else {
      alert('Please fill all fields');
    }
   
}
}
