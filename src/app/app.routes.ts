import { Routes } from '@angular/router';
import { Login } from './features/patient/login/login';
import { Home } from './features/home/home';
import { Register } from './features/patient/register/register';
import { ApplicationHome } from './features/application-home/application-home';
import { MedicalHistory } from './features/medical-history/medical-history';


export const routes: Routes = [
    {path:"", component:ApplicationHome},
    {path : 'home', component: Home},
    {path : 'register', component: Register},
    {path: 'login', component:Login},
    {path: 'MedicalHistory', component:MedicalHistory}
];
