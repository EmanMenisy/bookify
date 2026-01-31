import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import {
  Carousel,
  CarouselModule,
  CarouselResponsiveOptions,
} from 'primeng/carousel';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { Router, RouterModule } from '@angular/router';
import { SharedModule } from 'primeng/api';
import { BookService } from '../../../shared/services/book.service';
import { environment } from '../../../../environments/environment.development';
import { CartService } from '../../../shared/services/cart.service';
import { FavouriteService } from '../../../shared/services/favourite.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-new-relase-booke',
  imports: [
    CommonModule,
    CarouselModule,
    ButtonModule,
    Carousel,
    RouterModule,
    SharedModule,
  ],
  templateUrl: './new-relase-booke.component.html',
  styleUrl: './new-relase-booke.component.scss',
})
export class NewRelaseBookeComponent implements OnInit {
  bookLists: any[] = [];
  responsiveOptions: CarouselResponsiveOptions[] | undefined;
  product: any;
  quantity: number = 1;

  @ViewChild('topCarousel') carousel!: Carousel;
  imgUrl = environment.baseUrl;
  constructor(
    private _BookService: BookService,
    private _router: Router,
    private _CartService: CartService,
    private _FavouriteService: FavouriteService,
    private _ToastrService: ToastrService
  ) {}
  getAllBooks() {
    this._BookService.getallBooks().subscribe({
      next: (res) => {
        this.bookLists = res.books;
        console.log(this.bookLists);
      },
      error: (res) => {
        console.log(res);
      },
    });
  }

  ngOnInit(): void {
    this.getAllBooks();
  }

  addToCart(id: any) {
    this._CartService.AddToCart(id).subscribe({
      next: (res) => {
      console.log(res);
       this._ToastrService.success('book added successfully')
       this._CartService.updateCartItemCount(res.totalQuantity);
      },
      error: (err) => {
        console.log(err);
        this._ToastrService.error(err);
      },
    });
  }

  addToFavourite(id: any) {
    this._FavouriteService.AddToFavourite(id).subscribe({
      next: (res) => {
        console.log(res);
        this._ToastrService.success('book added successfully')

      },
      error: (err) => {
        this._ToastrService.error(err.error.message);
      },
      complete: () => {},
    });
  }
}
