import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../Services/auth.service';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.scss',
  standalone:false
})
export class ResetPasswordComponent implements OnInit {
isLoading:boolean = false;

constructor(private _AuthService:AuthService , private _Router:Router , private _ToastrService:ToastrService) {
}
  
  resetForm = new FormGroup({
  email: new FormControl('',[Validators.required , Validators.email]),
  otp: new FormControl('', [Validators.required]),
  password: new FormControl('',[Validators.required])
})

resetPassword(data:any){
 this.isLoading = true;
 this._AuthService.resetPassword(data).subscribe({
  next:(res)=>{
    this._ToastrService.success('you have reset your password successfuly , now try to logIn again')
  },
  error:(err)=>{
    this._ToastrService.error('make sure your OTP or email is vaild' , err.error.message);
    this.isLoading = false;
  },
  complete:()=>{
    setTimeout(()=> {
      this._Router.navigate(['/auth/login']);
    }, 1500)
    this.isLoading= false;
  },
 })
}


ngOnInit(): void {
      
}

}
