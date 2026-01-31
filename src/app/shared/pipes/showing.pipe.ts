import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'showing'
})
export class ShowingPipe implements PipeTransform {

  transform(listbook:any[],value:number): any[] {

    return  listbook.slice(0,value);

  }

  

}
