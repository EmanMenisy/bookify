import { CategoryService } from './../../../shared/services/category.service';
import { Component } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { BookService } from '../../../shared/services/book.service';
import { CartService } from '../../../shared/services/cart.service';
import { Router, RouterLink } from '@angular/router';
import { SharedModule } from '../../../shared/shared.module';

@Component({
  selector: 'app-category-list',
  imports: [SharedModule],
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.scss'
})
export class CategoryListComponent {
CategoryLists: any[] = [];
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
  previousflg = false
  nextflag = false
  searchWord:string = ""
  constructor(private _CategoryService: CategoryService, private _router: Router , private _CartService:CartService) {}
  ngOnInit(): void {
    this.getAllCategories();
    window.scrollTo(0, 0);
  }

  getAllCategories(){
    var payload: any;
      payload = {
        pageNumber: this.pagenumber,
        pageSize: this.showing,
        // sortDesc: this.sortWord,
        categoryName: this.searchWord
      };
      console.log(payload)
    this._CategoryService.getAllCategory(payload).subscribe({
      next: (res) => {
        this.CategoryLists = res.categories;
        console.log('heloo from search')
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  gridthree() {
    this.gridStyle = 'col-md-4';
  }

  gridfour() {
    this.gridStyle = 'col-md-3';
  }


  addToCart(book: any) {
    const bookdeatls = {
      book: String(book.id),
      quantity: this.quantity,
    };
    this._CartService.AddToCart(bookdeatls).subscribe({
      next: (res) => {
        setTimeout(() => {
          this._router.navigate(['/cart']);
        }, 3000);
      },
    });
  }

  next(){
     this.pagenumber++
      if(this.pagenumber >= 18){
        this.nextflag = true
       this.previousflg = false

      }
      console.log(this.pagenumber)
      this.getAllCategories()
      
  }

  previous(){
    this.pagenumber--
    if(this.pagenumber == 1){
      this.previousflg = true
      this.nextflag = false
    }
     console.log(this.pagenumber)
    this.getAllCategories()
  }

  DisplayBook(){
    this.pageSize = this.showing
    this.getAllCategories()
  }
}
