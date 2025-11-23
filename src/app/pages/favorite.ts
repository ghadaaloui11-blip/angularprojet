import { Injectable } from '@angular/core';
import { MonumentArchitectural } from '../services/monument-architectural';

@Injectable({
  providedIn: 'root',
})
export class Favorite {
  private favorites: MonumentArchitectural[] = [];

 
  addFavorite(monument: MonumentArchitectural) {
    let exists = false;
    for (let i = 0; i < this.favorites.length; i++) {
      if (this.favorites[i].id === monument.id) {
        exists = true;
        break;
      }
    }

    if (!exists) {
      this.favorites.push(monument);
    }
  }


  removeFavorite(id: string) {
    const newFavorites: MonumentArchitectural[] = [];
    for (let i = 0; i < this.favorites.length; i++) {
      if (this.favorites[i].id !== id) {
        newFavorites.push(this.favorites[i]);
      }
    }
    this.favorites = newFavorites;
  }

  
  getFavorites(): MonumentArchitectural[] {
    return this.favorites;
  }
}
