import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'price'
})
export class PricePipe implements PipeTransform {

  transform(BookList:any[], minprice:number, maxprice:number): any[]{
    if(maxprice == 0 || minprice == 0){
      return BookList;
    }
    return BookList.filter(a=> a.price >= minprice && a.price <= maxprice);
  }

}
