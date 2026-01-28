import { Injectable } from '@angular/core';

export type CartItem = {
  restaurantId: number;
  dishId: number;
  name: string;
  price: number;
  qty: number;
};

@Injectable({ providedIn: 'root' })
export class CartService {
  private _items: CartItem[] = [];

  items(): CartItem[] {
    return this._items;
  }

  add(item: Omit<CartItem, 'qty'>): void {
    const existing = this._items.find(
      x => x.restaurantId === item.restaurantId && x.dishId === item.dishId
    );

    if (existing) {
      existing.qty += 1;
    } else {
      this._items.push({ ...item, qty: 1 });
    }
  }

  inc(restaurantId: number, dishId: number): void {
    const it = this._items.find(x => x.restaurantId === restaurantId && x.dishId === dishId);
    if (it) it.qty += 1;
  }

  dec(restaurantId: number, dishId: number): void {
    const it = this._items.find(x => x.restaurantId === restaurantId && x.dishId === dishId);
    if (!it) return;

    it.qty -= 1;
    if (it.qty <= 0) {
      this.remove(restaurantId, dishId);
    }
  }

  remove(restaurantId: number, dishId: number): void {
    this._items = this._items.filter(x => !(x.restaurantId === restaurantId && x.dishId === dishId));
  }

  clear(): void {
    this._items = [];
  }

  total(): number {
    return this._items.reduce((sum, it) => sum + it.price * it.qty, 0);
  }
}
