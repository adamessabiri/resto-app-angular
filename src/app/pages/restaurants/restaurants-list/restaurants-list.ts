import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

type Restaurant = {
  id: number;
  name: string;
  category: string;
  city: string;
  address: string;
  imageUrl: string;
};

@Component({
  selector: 'app-restaurants-list',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule],
  templateUrl: './restaurants-list.html',
  styleUrl: './restaurants-list.css',
})
export class RestaurantsList {
  restaurants: Restaurant[] = [
    {
      id: 1,
      name: 'Pizza Bella',
      category: 'Italien',
      city: 'Trois-Rivières',
      address: '123 Rue Notre-Dame',
      imageUrl: 'https://picsum.photos/seed/pizza/900/400',
    },
    {
      id: 2,
      name: 'Sushi Zen',
      category: 'Japonais',
      city: 'Montréal',
      address: '55 Rue Sainte-Catherine',
      imageUrl: 'https://picsum.photos/seed/sushi/900/400',
    },
    {
      id: 3,
      name: 'Tajine House',
      category: 'Marocain',
      city: 'Québec',
      address: '88 Boulevard René-Lévesque',
      imageUrl: 'https://picsum.photos/seed/tajine/900/400',
    },
  ];
}
