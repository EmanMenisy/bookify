import { Component } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { ActivatedRoute } from '@angular/router';
import { BookService } from '../../../shared/services/book.service';
import { CurrencyPipe, SlicePipe } from '@angular/common';
import { SharedModule } from '../../../shared/shared.module';
import { CartService } from '../../../shared/services/cart.service';
import { CategoryService } from '../../../shared/services/category.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-book-details',
  imports: [CurrencyPipe , SharedModule , SlicePipe],
  templateUrl: './book-details.component.html',
  styleUrl: './book-details.component.scss',
})
export class BookDetailsComponent {
  bookId: any;
  book: any;
  quantity:number = 1
  imagesUrl = environment.baseUrl;
  relatedbooks:any
  constructor(
    private _ActivatedRoute: ActivatedRoute,
    private _BookService: BookService,
    private _CartService:CartService,
    private _CategoryService:CategoryService,
    private _ToastrService:ToastrService
  ) {
    this.bookId = this._ActivatedRoute.snapshot.params['id'];
  }

  ngOnInit(): void {
    this.getBookById(this.bookId);
  }

  getBookById(id: any) {
    this._BookService.getBookById(id).subscribe({
      next: (res) => {
        this.book = res;
      },
      error:(err)=>{
         console.log(err);
      }
    });
  }


  addToCart(id:any){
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

  getCategoryById(categoryId:any){
    this._CategoryService.getCategoryById(categoryId).subscribe({
      next:(res)=>{
        this.relatedbooks = res.books
      }
    })
  }
}
