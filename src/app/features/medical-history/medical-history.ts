import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NgModel } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Patient } from '../../core/services/patient';
import { Router } from '@angular/router';

@Component({
  selector: 'app-medical-history',
  imports: [FormsModule,CommonModule],
  templateUrl: './medical-history.html',
  styleUrl: './medical-history.css',
})
export class MedicalHistory {
  history = {
  allergies: '',
  pastDiseases: '',
  ongoingMedications: '',
  smoking: '',
  alcohol: '',
  surgeries: '',
  familyHistory: ''
};
constructor(private http : HttpClient, private router: Router, ){}

patient_name : string='';


saveHistory (){
  const patient = JSON.parse(localStorage.getItem('patient') || '{}')

  const patientId = patient.id;

  this.http.post(`http://localhost:8080/api/doctor/history/${patientId}`, this.history).subscribe({
    next:() => alert('Medical history saved successfully'), 
    error: () => alert('Error Saving Data')
  });


}


ngOnInit (){
  const patient = JSON.parse(localStorage.getItem('patient') || '{}')

  const patientId = patient.id;
  this.patient_name = patient.name;

  this.http.get(`http://localhost:8080/api/patient/history/${patientId}`
  );


}

 goHome(){
      this.router.navigateByUrl('/')
    }


}
