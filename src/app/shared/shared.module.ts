import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar.component';
import { AltNavComponent } from './components/alt-nav/alt-nav.component';
import { FooterComponent } from './components/footer/footer.component';
import { NewRelaseBookeComponent } from '../core/components/new-relase-booke/new-relase-booke.component';
import { HomeCarousalComponent } from '../core/components/home-carousal/home-carousal.component';
import { BookCategoriesComponent } from '../core/components/book-categories/book-categories.component';
import { ArticlesComponent } from '../core/components/articles/articles.component';
import { FeatureBookComponent } from '../core/components/feature-book/feature-book.component';
import { NewSettelerComponent } from '../core/components/new-setteler/new-settelercomponent';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [],
  imports:[
    CommonModule,
    NavbarComponent,
    AltNavComponent,
    FooterComponent,
    HomeCarousalComponent,
    BookCategoriesComponent,
    ArticlesComponent,
    FeatureBookComponent,
    NewSettelerComponent,
    NewRelaseBookeComponent,
    FormsModule
  ],
  exports:[
    NavbarComponent,
    AltNavComponent,
    FooterComponent,
    HomeCarousalComponent,
    BookCategoriesComponent,
    ArticlesComponent,
    FeatureBookComponent,
    NewSettelerComponent,
    NewRelaseBookeComponent,
    FormsModule
    
  ]
})
export class SharedModule { }
