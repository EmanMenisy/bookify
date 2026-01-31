import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookService } from '../../../shared/services/book.service';
import { environment } from '../../../../environments/environment.development';


@Component({
  selector: 'app-home-carousal',
  imports: [CommonModule],
  templateUrl: './home-carousal.component.html',
  styleUrl: './home-carousal.component.scss',
})
export class HomeCarousalComponent implements OnInit {
  bookList: any[] = [];
  imgUrl = environment.baseUrl
  constructor(private _BookService: BookService) {}

  getBooks() {
    this._BookService.getallBooks().subscribe({
      next: (res) => {
        this.bookList = res.books;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  ngOnInit(): void {
    this.getBooks();
  }
}


