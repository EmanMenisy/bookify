import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators,  FormBuilder } from '@angular/forms';
import { AuthService } from '../Services/auth.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
  standalone:false
})
export class RegisterComponent implements OnInit {
registerForm!:FormGroup
 constructor(private _AuthService:AuthService , private _FormBuilder: FormBuilder
   , private _Router:Router
  ,private _ToastrService:ToastrService
) {
 }

  ngOnInit(): void {
        this.registerForm = this._FormBuilder.group({
        firstName: new FormControl ('', [Validators.required]),
        lastName: new FormControl('', [Validators.required]),
        userName: new FormControl('', [Validators.required]),
        email: new FormControl('', [Validators.required , Validators.email]),
        password: new FormControl('', [Validators.required]),
        phone: new FormControl ('', [Validators.required]),
        age: new FormControl ('', [Validators.required])
      });
  }

  register(data:any){
     this._AuthService.Register(data).subscribe({
      next:(res)=>{
        this._ToastrService.success('you have registered successfuly')
      },
      error:(err)=>{
        this._ToastrService.error(err.error.message)
      },
      complete:()=>{
        this._Router.navigate(['/auth/login'])
      }
     }) 
  }
  
}
