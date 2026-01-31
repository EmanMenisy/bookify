import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../Services/auth.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  standalone:false
})
export class LoginComponent implements OnInit {
  IsShown:boolean = false;
  isLoading:boolean = false;
  
  constructor(private _auth:AuthService , private _Router:Router, private _ToastrService:ToastrService
  ){}
  loginForm = new FormGroup({
  email: new FormControl('',[Validators.required , Validators.email]),
  password: new FormControl('',[Validators.required])
})

Login(data:any){
  this.isLoading = true;
  this._auth.Login(data).subscribe({
    next:(res)=>{
      localStorage.setItem('UserToken', res.token)
    },
    error:(err)=>{
      this._ToastrService.error(err.error.message)
       this.isLoading = false;
    },
    complete:()=>{
      this._ToastrService.success('login successfuly')
      setTimeout(()=>{
            this._Router.navigate(['/home'])
      },1500)
    },
  })
}

seePassword(){
  this.IsShown =! this.IsShown;
}
  
ngOnInit(): void {
    
   
}

}
