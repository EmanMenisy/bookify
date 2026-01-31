import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sorting'
})
export class SortingPipe implements PipeTransform {

  transform(listbook:any[] ,value:string): any[] {
     
    if(value == 'Asc'){
      console.log(value);
      console.log(listbook.sort((a , b) => a.name.localeCompare(b.name)));
      return listbook.sort((a , b) => a.name.localeCompare(b.name));
    }
    else if(value == "Desc"){
      console.log(value);
      listbook.sort((a , b)=> b.name.localeCompare(a.name));
      console.log(listbook.sort((a , b)=> b.name.localeCompare(a.name)))
      return listbook.sort((a , b)=> b.name.localeCompare(a.name));
    }
    else{
      return listbook;
    } 
  }

}
