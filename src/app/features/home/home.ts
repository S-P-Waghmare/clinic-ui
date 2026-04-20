import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Patient } from '../../core/services/patient';
import { Router } from '@angular/router';


@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  constructor(private router : Router){}
  userName : string = '';

  ngOnInit(){
    const patientData = localStorage.getItem('patient');

    if(patientData) {
      const patient = JSON.parse (patientData);
      this.userName = patient.name;
    }
  }

  logout(){
    this.router.navigateByUrl('/');
    alert('logged out')
  }

  getHistory(){
    
    this.router.navigateByUrl('/MedicalHistory')
  }
}
