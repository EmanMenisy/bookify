import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CategoryService } from '../../../shared/services/category.service';
import { environment } from '../../../../environments/environment.development';

@Component({
  selector: 'app-category-details',
  imports: [],
  templateUrl: './category-details.component.html',
  styleUrl: './category-details.component.scss'
})
export class CategoryDetailsComponent implements OnInit {
categoryId:any
category:any
imageUrl = environment.baseUrl
  constructor(private _ActivatedRoute: ActivatedRoute , private _CategoryService:CategoryService) {
     this.categoryId = this._ActivatedRoute.snapshot.params['id'];
    
    }

     
  ngOnInit(): void {
   this.getCategoryById(this.categoryId)
  }

 getCategoryById(id:any){
   this._CategoryService.getCategoryById(id).subscribe({
    next:(res)=>{
      this.category = res
      console.log(this.category)
    }
   })
 }

}
