import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MonumentArchitectural } from '../../services/monument-architectural';
import { Favorite } from '../favorite';

@Component({
  selector: 'app-gallery',
  imports: [RouterLink],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery {

  favorites: MonumentArchitectural[] = [];

  private readonly favService: Favorite=inject(Favorite);

  ngOnInit(): void {
    this.favorites = this.favService.getFavorites();
  }
}
