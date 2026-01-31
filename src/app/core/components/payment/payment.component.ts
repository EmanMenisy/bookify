import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CartService } from '../../../shared/services/cart.service';
import { Dialog } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { AvatarModule } from 'primeng/avatar';

@Component({
  selector: 'app-payment',
  imports: [ ButtonModule,
    FormsModule,
    ReactiveFormsModule,
    Dialog, ButtonModule, InputTextModule, AvatarModule
  ],
  templateUrl: './payment.component.html',
  styleUrl: './payment.component.scss'
})
export class PaymentComponent implements OnInit {
id:any
visible: boolean = false;
constructor(private _route:ActivatedRoute , private _CartService:CartService , private _Router:Router) {}
  ngOnInit(): void {
      this.id = this._route.snapshot.paramMap.get('id')!;
  }

  checkoutForm = new FormGroup({
    name: new FormControl('', Validators.required),
    address: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', Validators.required),
    city: new FormControl('', Validators.required),
    country: new FormControl('', Validators.required),
    cardNumber: new FormControl('', [
      Validators.required,
      Validators.pattern('^[0-9]{16}$')
    ]),
    cvv: new FormControl('', [
      Validators.required,
      Validators.pattern('^[0-9]{3}$')
    ]),
    basketId: new FormControl('' , Validators.required)
  })

    

  submit() {
      this.checkoutForm.patchValue({
        basketId : this.id
      })
      console.log(this.checkoutForm);
      this._CartService.Payment(this.checkoutForm.value).subscribe({
        next:(res)=>{
            console.log(res)
            this.visible = true;
            this.checkoutForm.reset();
        },
        error:(err)=>{console.log(err)},
        complete:()=>{
         
        },
      })
      
  }

  close(){
    this._Router.navigate(['/home'])
  }
}
