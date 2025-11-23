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
    
    this.filterForm = this.fb.group({
      region: [''],
      style: [''],
      price: [''],
      search: ['']
    });

 
    this.mapService.getLocalisations().subscribe(data => this.localisations = data);
    this.mapService.getStylesArchitecturaux().subscribe(data => this.stylesArchitecturaux = data);

   
    this.mapService.getMonument().subscribe(data => {
      this.allMonuments = data;
      this.filteredMonuments = data;
    });

    this.filterForm.valueChanges.subscribe(values => {
      this.applyFilters(values.region, values.style, values.price, values.search);
    });
  }

  applyFilters(region?: string, style?: string, price?: string, search?: string) {
  
    this.filteredMonuments = this.allMonuments.filter(monument => {
      let match = true;

      if (region && region !== '') match = match && monument.region === region;
      if (style && style !== '') match = match && monument.style === style;

     
      if (search && search.trim() !== '') {
        const searchLower = search.toLowerCase();
        match = match && monument.nom.toLowerCase().includes(searchLower);
      }

      return match;
    });

  
    if (price === 'croissant') this.filteredMonuments.sort((a, b) => a.prixVisite - b.prixVisite);
    if (price === 'décroissant') this.filteredMonuments.sort((a, b) => b.prixVisite - a.prixVisite);
  }
}
