import { AuthComponent } from './auth/auth.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { ForgetPasswordComponent } from './forget-password/forget-password.component';

const routes: Routes = [
  {path:'', component: AuthComponent,
    children:[
      {path: '', redirectTo: 'login', pathMatch: 'full'},
      {path:'login', component:LoginComponent},
      {path:'register', component:RegisterComponent},
      {path:'change', component:ChangePasswordComponent},
      {path:'reset', component:ResetPasswordComponent},
      {path:'forget', component:ForgetPasswordComponent},
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }
