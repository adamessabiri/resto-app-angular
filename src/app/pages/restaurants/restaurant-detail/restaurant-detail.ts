import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

type Dish = {
  id: number;
  name: string;
  description: string;
  price: number; 
  category: string;
};

@Component({
  selector: 'app-restaurant-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule],
  templateUrl: './restaurant-detail.html',
  styleUrl: './restaurant-detail.css',
})
export class RestaurantDetail {
  restaurantId = 0;

  dishes: Dish[] = [
    { id: 1, name: 'Pizza Margherita', description: 'Tomate, mozzarella, basilic', price: 12.99, category: 'Pizzas' },
    { id: 2, name: 'Pizza Pepperoni', description: 'Pepperoni, fromage', price: 14.99, category: 'Pizzas' },
    { id: 3, name: 'Tiramisu', description: 'Dessert italien classique', price: 6.5, category: 'Desserts' },
  ];

  constructor(private route: ActivatedRoute) {
    this.restaurantId = Number(this.route.snapshot.paramMap.get('id')) || 0;
  }
}
