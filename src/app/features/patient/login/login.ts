import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PatientService } from '../../../core/services/patient.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email = '';
  password = '';
  
 

  constructor(private patientService : PatientService ,  private router: Router
){}

 
  login(){
    const request = {
      email :this.email,
      password: this.password
    }

    this.patientService.login(request.email, request.password).subscribe({
      next: (res) => {
        localStorage.setItem ('patient', JSON.stringify(res));

        this.router.navigateByUrl("/home")
      }
    })    
    };

    goHome(){
      this.router.navigateByUrl('/')
    }
  
}
