import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../Services/auth.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-forget-password',
  templateUrl: './forget-password.component.html',
  styleUrl: './forget-password.component.scss',
  standalone:false
})
export class ForgetPasswordComponent {
  isLoading:boolean = false;
  constructor(private _AuthService:AuthService , private _Router:Router , private _ToastrService:ToastrService) {
  }

  forgetForm = new FormGroup({
    email: new FormControl('' , [Validators.email]),
  })

  sendEmail(email:any){
    this.isLoading = true;
     this._AuthService.forgetPassword(email).subscribe({
      next:(res)=>{
        console.log(res)
        this._ToastrService.success('OTP has been sent to to your email , please check it')
      },
      error:(err)=>{
        console.log(err)
        this._ToastrService.error(err.error.message)
        this.isLoading = false;
      },
      complete:()=>{
        setTimeout(()=>{
            this._Router.navigate(['/auth/reset'])
        }, 1500);
      },
     })
  }
  

}
