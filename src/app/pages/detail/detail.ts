import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Mapservice } from '../../services/mapservice';
import { Commentaire, MonumentArchitectural } from '../../services/monument-architectural';
import { Weather } from '../../services/weather';


@Component({
  selector: 'app-detail',
  imports: [RouterLink],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail implements OnInit {
  private readonly weather = inject(Weather);
  private readonly mapService = inject(Mapservice);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);


  monument?: MonumentArchitectural;      // le monument sélectionné
  commentaires: Commentaire[] = [];      // ses commentaires
  weatherInfo:any =null;
  favoris: string[] = [];

  ngOnInit(): void {
  const id = this.route.snapshot.paramMap.get('id');

  if (id) {
    this.mapService.getMonument().subscribe((data: MonumentArchitectural[]) => {
      this.monument = data.find(m => m.id === id);

      if (this.monument) {
        this.commentaires = this.monument.commentaires;

        // Vérifier que la région existe avant d'appeler l'API météo
        if (this.monument.region) {
          this.weather.getWeather(this.monument.region).subscribe(
            meteo => {
              this.weatherInfo = meteo;
              console.log("Météo chargée :", meteo);
            },
            err => console.error("Erreur météo :", err)
          );
        }
      }
    });
  }
}


  onAfficher(id: string) {
    this.router.navigate(['/details', id]); // navigation vers la page de détail
  }
  toggleFavori(monumentId: string) {
  if(this.favoris.includes(monumentId)) {
    this.favoris = this.favoris.filter(id => id !== monumentId);
  } else {
    this.favoris.push(monumentId);
  }
  }
}