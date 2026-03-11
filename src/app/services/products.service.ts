import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface Product{
  id:String;
  name:String;
  description:String;
  price:number;
  category:String;
  image:String;
  active:boolean;
}

type ApiResponse={
  page:number;
  perpage:number;
  total:number;
  results:Product[];
}

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  httpClient=inject(HttpClient);
  getAll():Promise<ApiResponse>{
    return firstValueFrom
    (this.httpClient.get<ApiResponse>
      ('https://peticiones.online/api/products'));
  }
  
}
