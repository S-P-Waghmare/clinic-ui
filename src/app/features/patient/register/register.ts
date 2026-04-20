import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PatientService } from '../../../core/services/patient.service';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  patient = {
    name: '',
    email: '',
    password: '',
    phone: '',
    dateOfBirth: '',
    gender: ''
  };

  constructor (private patientService : PatientService){}

  register(){
    this.patientService.register(this.patient).subscribe({
      next:(res) => {
        alert("Registration Successful")
      },
      error:(err) => {
        alert('error'+ err.message)
      }
    });
  }


}
