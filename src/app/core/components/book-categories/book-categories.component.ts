import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { Carousel, CarouselModule } from 'primeng/carousel';
import { environment } from '../../../../environments/environment.development';
import { CategoryService } from '../../../shared/services/category.service';
import { AuthRoutingModule } from "../../../Auth/auth-routing.module";
CategoryService
@Component({
  selector: 'app-book-categories',
  imports: [CommonModule, CarouselModule, ButtonModule, Carousel, AuthRoutingModule],
  templateUrl: './book-categories.component.html',
  styleUrl: './book-categories.component.scss'
})
export class BookCategoriesComponent implements OnInit {
  BookCategories:any[] = []
  ImageUrl = environment.baseUrl
  constructor(private _CategoryService:CategoryService){}
    @ViewChild('categoryCarousel') carousel!: Carousel;

  getAllGategories(){
    this._CategoryService.getAllCategory().subscribe({
      next:(res)=>{
        this.BookCategories = res.categories
      }
    })
  }

 
  goNext(event:MouseEvent) {
    this.carousel.navForward(event);
  }

  goBack(event:MouseEvent) {
    this.carousel.navBackward(event);
  }
  
  ngOnInit(): void {
    this.getAllGategories()
  }




}
