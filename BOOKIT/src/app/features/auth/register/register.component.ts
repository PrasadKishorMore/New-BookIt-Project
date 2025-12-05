import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  standalone: true,  
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  name: string = '';
  email: string = '';
  password: string = '';

    constructor(private router: Router) {}

  onRegister() {
    if (this.email && this.password) {
      alert('Registered Successfully!');
      this.router.navigate(['/home']); // Navigate to Home after register
    } else {
      alert('Please fill all fields');
    }
  }
}
