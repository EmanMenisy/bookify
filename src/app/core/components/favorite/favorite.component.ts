import { SharedModule } from './../../../shared/shared.module';
import { Component, OnInit } from '@angular/core';
import { FavouriteService } from '../../../shared/services/favourite.service';
import { environment } from '../../../../environments/environment.development';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { BookService } from '../../../shared/services/book.service';
import { CartService } from '../../../shared/services/cart.service';
import { ToastrService } from 'ngx-toastr';
SharedModule

@Component({
  selector: 'app-favorite',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
    SharedModule,
  ],
  templateUrl: './favorite.component.html',
  styleUrl: './favorite.component.scss',
})
export class FavoriteComponent implements OnInit{
  FavouriteBook: any[] = [];
  binding: any;
  sortWord: boolean = true;
  showing: number = 10;
  MinPrice: number = 0;
  MaxPrice: number = 0;
  gridStyle: string = 'col-md-4';
  quantity: number = 1;
  imgUrl = environment.baseUrl;
  previousflg = false;
  nextflag = false;
  searchWord: string = '';
  constructor(
    private _router: Router,
    private _CartService: CartService,
    private _FavouriteService: FavouriteService,
    private _ToastrService: ToastrService
  ) {}
  ngOnInit(): void {
    this.getAllFavouriteBooks()
  }

  getAllFavouriteBooks() {
    this._FavouriteService.getFavouriteBooks().subscribe({
      next: (res) => {console.log(res.favItems)
        this.FavouriteBook = res.favItems
      },
      error: (err) => {console.log(err)},
    });
  }

  addToCart(id: any) {
    this._CartService.AddToCart(id).subscribe({
      next: (res) => {
        this._ToastrService.success('book added to cart successfully');
        this._router.navigate(['/cart']);
      },
      error: (err) => {
        this._ToastrService.error(err);
        console.log(err);
      },
    });
  }

  deleteBook(id:any){
    console.log(id)
    this._FavouriteService.deleteFavourite(id).subscribe({
      next:(res)=>{
        this.getAllFavouriteBooks()
      },
      error:(err)=>{console.log(err)},
      complete:()=>{},
    })
  }
}
