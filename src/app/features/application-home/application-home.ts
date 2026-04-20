import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-application-home',
  imports: [CommonModule],
  templateUrl: './application-home.html',
  styleUrl: './application-home.css',
})
export class ApplicationHome {
constructor (private router : Router){}
  goToLogin(){
    this.router.navigateByUrl('/login');
  }

  goToRegister(){
    this.router.navigateByUrl('/register');
  }
}


