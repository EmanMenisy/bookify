import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Init } from 'node:v8';
import { CartService } from '../../services/cart.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-navbar',
  imports: [ CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit {
 cartCount$!: Observable<number>;
  constructor(private _CartService:CartService , private _Router:Router ) { }
  ngOnInit(): void {
     this.cartCount$ = this._CartService.cartItemCount$;
     this.getCartBooks()
  }


getCartBooks() {
    this._CartService.basketBooks().subscribe({
      next: (res) => {
         this._CartService.updateCartItemCount(res.totalQuantity);
      },
    });
  }

   LogOut() {
    localStorage.removeItem('token');
    this._Router.navigate(['auth/login']);
  }
}
