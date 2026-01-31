import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NewRelaseBookeComponent } from './components/new-relase-booke/new-relase-booke.component';
import { ProductsComponent } from './components/products/products.component';
import { CartComponent } from './components/cart/cart.component';
import { HomeComponent } from './components/home/home.component';
import { CoreComponent } from './core.component';
import { CategoryListComponent } from './components/category-list/category-list.component';
import { CategoryDetailsComponent } from './components/category-details/category-details.component';
import { BookDetailsComponent } from './components/book-details/book-details.component';
import { FavoriteComponent } from './components/favorite/favorite.component';
import { PaymentComponent } from './components/payment/payment.component';
import { ContactUsComponent } from './components/contact-us/contact-us.component';
import { AboutUsComponent } from './components/about-us/about-us.component';

const routes: Routes = [

  {path:'' , component: CoreComponent,
    children:[
      {path:'' , component:HomeComponent},
      {path:'home' , component:HomeComponent},
      {path:'home/relase' , component:NewRelaseBookeComponent},
      {path:'product' , component:ProductsComponent},
      {path:'category' , component:CategoryListComponent},
      {path:'category/:id' , component:CategoryDetailsComponent},
      {path:'book/:id' , component:BookDetailsComponent},
      {path:'cart' , component:CartComponent},
      {path:'payment/:id' , component:PaymentComponent},
      {path:'favourite' , component:FavoriteComponent},
      {path:'contact' , component:ContactUsComponent},
      {path:'about' , component:AboutUsComponent},
    ]
  },
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CoreRoutingModule { }
