import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Patient } from '../../models/patient.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PatientService {

  private baseUrl = 'http://localhost:8080/api/patient';

  constructor(private http: HttpClient) {}

  register(patient: Patient): Observable<Patient> {
    return this.http.post<Patient>(`${this.baseUrl}/register`, patient);
  }

  login(email: string, password: string): Observable<Patient> {
    return this.http.post<Patient>(`${this.baseUrl}/login?email=${email}&password=${password}`, {});
  }
}