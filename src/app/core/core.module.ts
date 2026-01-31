import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CoreRoutingModule } from './core-routing.module';
import { SharedModule } from '../shared/shared.module';
import { HomeComponent } from './components/home/home.component';
import { NewRelaseBookeComponent } from './components/new-relase-booke/new-relase-booke.component';
import { BookCategoriesComponent } from './components/book-categories/book-categories.component';
import { HomeCarousalComponent } from './components/home-carousal/home-carousal.component';
import { FeatureBookComponent } from './components/feature-book/feature-book.component';
import { ArticlesComponent } from './components/articles/articles.component';
import { NewSettelerComponent } from './components/new-setteler/new-settelercomponent';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    CoreRoutingModule,
    HomeComponent,
    SharedModule,
  ], 
})
export class CoreModule { }
