import { Component, inject } from '@angular/core';
import { Mapservice } from '../../services/mapservice';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-filters',
  imports:[ReactiveFormsModule],
  templateUrl: './filters.html',
  styleUrls: ['./filters.css'],
})
export class Filters {
  private readonly mapService = inject(Mapservice);
  private readonly fb = inject(FormBuilder);

  filterForm!: FormGroup;
  localisations: any[] = [];
  stylesArchitecturaux: any[] = [];
  allMonuments: any[] = [];
  filteredMonuments: any[] = [];

  ngOnInit(): void {
    // 1. Initialiser le formulaire
    this.filterForm = this.fb.group({
      region: [''],
      style: [''],
      price: [''],
      search: ['']
    });

    // 2. Récupérer les localisations et styles
    this.mapService.getLocalisations().subscribe(data => this.localisations = data);
    this.mapService.getStylesArchitecturaux().subscribe(data => this.stylesArchitecturaux = data);

    // 3. Récupérer les monuments
    this.mapService.getMonument().subscribe(data => {
      this.allMonuments = data;
      this.filteredMonuments = data;
    });

    // 4. Appliquer les filtres à chaque changement
    this.filterForm.valueChanges.subscribe(values => {
      this.applyFilters(values.region, values.style, values.price, values.search);
    });
  }

  applyFilters(region?: string, style?: string, price?: string, search?: string) {
    // Filtrage
    this.filteredMonuments = this.allMonuments.filter(monument => {
      let match = true;

      if (region && region !== '') match = match && monument.region === region;
      if (style && style !== '') match = match && monument.style === style;

      // Recherche texte
      if (search && search.trim() !== '') {
        const searchLower = search.toLowerCase();
        match = match && monument.nom.toLowerCase().includes(searchLower);
      }

      return match;
    });

    // Tri par prix
    if (price === 'croissant') this.filteredMonuments.sort((a, b) => a.prixVisite - b.prixVisite);
    if (price === 'décroissant') this.filteredMonuments.sort((a, b) => b.prixVisite - a.prixVisite);
  }
}
