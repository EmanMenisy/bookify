import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookService } from '../../../shared/services/book.service';
import { environment } from '../../../../environments/environment.development';

@Component({
  selector: 'app-feature-book',
  imports: [CommonModule , RouterLink],
  templateUrl: './feature-book.component.html',
  styleUrl: './feature-book.component.scss'
})
export class FeatureBookComponent implements OnInit {
  bookList:any[] = [];
  constructor(private _BookService:BookService ) {}
  imgUrl = environment.baseUrl
  
  getBooks(){
      this._BookService.getallBooks().subscribe({
        next:(res)=>{
           this.bookList = res.books;
        },
        error:(err)=>{
          console.log(err)

        },
        complete:()=>{
        }
      })
     }


  ngOnInit(): void {

    this.getBooks();
    
  }

}
