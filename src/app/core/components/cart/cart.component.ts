import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, UntypedFormBuilder, Validators } from '@angular/forms';
import { CartService } from '../../../shared/services/cart.service';
import { environment } from '../../../../environments/environment.development';
import { StripeCardComponent, StripeElementsDirective } from 'ngx-stripe';

CartService;
@Component({
  selector: 'app-cart',
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    FormsModule,
    ReactiveFormsModule
    
  ],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss',
})
export class CartComponent implements OnInit {
  BasketBooksList: any[] = [];
  imgUrl = environment.baseUrl;
  totalPrice: any;
  showShipping: boolean = false;
  basketId:any
  constructor(
    private _CartService: CartService,
    private _Router:Router
  ) {}
 

  getCartBooks() {
    this._CartService.basketBooks().subscribe({
      next: (res) => {
        console.log(res);
        this.BasketBooksList = res.cartItems;
        this.totalPrice = res.totalPrice;
        this.basketId = res.cartItems[0].cartId
        this._CartService.updateCartItemCount(res.totalQuantity);
      },
    });
  }

  minusQuantity(book: any) {
    console.log(book.bookId);
    let basketItem = {
      bookId: book.bookId,
      quantity: --book.quantity,
    };
    this._CartService.updateBasket(basketItem).subscribe({
      next: (res) => {
        console.log(res);
        this.getCartBooks();
        if (book.quantity == 0) {
          this.deleteFromCart(book.bookId);
        }
        this._CartService.updateCartItemCount(book.quantity)
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  plusQuantity(book: any) {
    let basketItem = {
      bookId: book.bookId,
      quantity: ++book.quantity,
    };
    this._CartService.updateBasket(basketItem).subscribe({
      next: (res) => {
        console.log(res);
        this.getCartBooks();
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  ngOnInit(): void {
    this.getCartBooks();
  }

  proceedShippingData() {
   this._Router.navigate([`/payment/${this.basketId}`])
   console.log(this.basketId)
  }

  deleteFromCart(id: any) {
    this._CartService.deleteItem(id).subscribe({
      next: (res) => {
        console.log(res);
        this.getCartBooks();
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

}
