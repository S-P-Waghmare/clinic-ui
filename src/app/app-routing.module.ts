import { Route, RouterModule, Routes } from "@angular/router";
import { Register } from "./features/patient/register/register";
import { Login } from "./features/patient/login/login";
import { NgModule } from "@angular/core";
import { ApplicationHome } from "./features/application-home/application-home";
const routes: Routes = [
    
];

@NgModule({
    imports : [RouterModule.forRoot(routes)],
    exports : [RouterModule]
})
export class AppRAppRoutingModule {}
