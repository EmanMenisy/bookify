import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { SharedModule } from 'primeng/api';
import { BookService } from '../../../shared/services/book.service';
import { environment } from '../../../../environments/environment.development';
import { CartService } from '../../../shared/services/cart.service';
import { FavouriteService } from '../../../shared/services/favourite.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-products',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
    SharedModule,
  ],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent implements OnInit {
  bookLists: any[] = [];
  binding: any;
  sortWord: boolean = true;
  showing: number = 10;
  MinPrice: number = 0;
  MaxPrice: number = 0;
  gridStyle: string = 'col-md-4';
  quantity: number = 1;
  pagenumber = 1;
  pageSize = 10;
  imgUrl = environment.baseUrl;
  previousflg = false;
  nextflag = false;
  searchWord: string = '';
  active:boolean = true
  constructor(
    private _BookService: BookService,
    private _router: Router,
    private _CartService: CartService,
    private _FavouriteService: FavouriteService,
    private _ToastrService: ToastrService
  ) {}
  ngOnInit(): void {
    this.getAllBooks();
    window.scrollTo(0, 0);
  }

  getAllBooks() {
    var payload: any;
    if (this.MinPrice || this.MaxPrice > 0) {
      payload = {
        minprice: this.MinPrice,
        maxprice: this.MaxPrice,
        pageNumber: this.pagenumber,
        pageSize: this.pageSize,
        sortDesc: this.sortWord,
        bookName: this.searchWord,
      };
    } else {
      payload = {
        pageNumber: this.pagenumber,
        pageSize: this.pageSize,
        sortDesc: this.sortWord,
        bookName: this.searchWord,
      };
    }

    this._BookService.getallBooks(payload).subscribe({
      next: (res) => {
        this.bookLists = res.books;
        console.log(res);
        this.pagenumber = res.pageNumber;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  gridthree() {
    this.active != this.active
    this.gridStyle = 'col-md-4';
  }

  gridfour() {
    this.active != this.active
    this.gridStyle = 'col-md-3';
  }

  addToCart(id: any) {
    this._CartService.AddToCart(id).subscribe({
      next: (res) => {
          this._ToastrService.success('book added to cart successfully')
          this._router.navigate(['/cart']);
      },
      error: (err) => {
          this._ToastrService.error(err)
          console.log(err)  
      },
    });
  }

  next() {
    this.pagenumber++;
    if (this.pagenumber >= 18) {
      this.nextflag = true;
      this.previousflg = false;
    }
    console.log(this.pagenumber);
    this.getAllBooks();
  }

  previous() {
    this.pagenumber--;
    if (this.pagenumber == 1) {
      this.previousflg = true;
      this.nextflag = false;
    }
    console.log(this.pagenumber);
    this.getAllBooks();
  }

  DisplayBook() {
    this.pageSize = this.showing;
    this.getAllBooks();
  }

  addToFavourite(id: any) {
    this._FavouriteService.AddToFavourite(id).subscribe({
      next: (res) => {
        console.log(res);
        this._ToastrService.success('book added successfully');
      },
      error: (err) => {
        this._ToastrService.error(err.error.message);
      },
      complete: () => {},
    });
  }
}
