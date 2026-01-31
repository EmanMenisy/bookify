import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { BookService } from '../../services/book.service';
import { CartService } from '../../services/cart.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-alt-nav',
  imports: [CommonModule, RouterModule],
  templateUrl: './alt-nav.component.html',
  styleUrl: './alt-nav.component.scss',
})
export class AltNavComponent implements OnInit {
  cartCount$!: Observable<number>;
  constructor(
    private _CartService: CartService,
    private _Router: Router,
  ) {}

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
