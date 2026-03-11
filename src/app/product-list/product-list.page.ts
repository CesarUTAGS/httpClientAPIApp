import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar, 
  IonLabel, 
  IonList, 
  IonItem, 
  IonThumbnail,
  IonListHeader 
} from '@ionic/angular/standalone';
import { Product, ProductsService } from '../services/products.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.page.html',
  styleUrls: ['./product-list.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    IonContent, 
    IonHeader, 
    IonTitle, 
    IonToolbar, 
    IonLabel, 
    IonList, 
    IonItem, 
    IonThumbnail,
    IonListHeader
  ]
})
export class ProductListPage implements OnInit {

  products: Product[] = [];
  

  private productService = inject(ProductsService);

  constructor() {
   
  }

    async ngOnInit() {
    try {
      const response = await this.productService.getAll();
      
      this.products = response.results;
    } catch (error) {
      console.error('Error cargando productos:', error);
    }
  }
}