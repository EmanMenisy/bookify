import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../Services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.scss',
  standalone:false
})
export class ChangePasswordComponent {
  show: boolean = false;
  isLoading:boolean= false;
  constructor(private _AuthService:AuthService,
    private _Router:Router, private _ToastrService:ToastrService
  ){

  }
  changePasswordForm = new FormGroup({
  password: new FormControl('',[Validators.required , Validators.email]),
  password_new: new FormControl('',[Validators.required])
})

changePassword(data:any){
  this.isLoading = true;
  this._AuthService.changepassword(data).subscribe({
    next:(res)=>{
      console.log(res)
       this._ToastrService.success('password changed successfully')
    },
    error:(err)=>{
             console.log(err)
             this._ToastrService.error('sorry', err.error.message);
             this.isLoading = false;
    },
    complete:()=>{
       setTimeout(()=>{
         this._Router.navigate(['/auth/login'])
       } , 1500)
    }
  })
}

seePassword(){
  this.show =! this.show;
}
  
ngOnInit(): void {
    
   
}
}
