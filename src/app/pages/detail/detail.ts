import { DatePipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Mapservice } from '../../services/mapservice';
import { Commentaire, MonumentArchitectural } from '../../services/monument-architectural';
import { Weather } from '../../services/weather';
import { Favorite } from '../favorite';


@Component({
  selector: 'app-detail',
  imports: [RouterLink,DatePipe],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail implements OnInit {
  private readonly weather:Weather= inject(Weather);
  private readonly mapService:Mapservice = inject(Mapservice);
  private readonly favservice:Favorite = inject(Favorite);
  private readonly router:Router= inject(Router);
  private readonly route:ActivatedRoute = inject(ActivatedRoute);



  monument?: MonumentArchitectural;      
  commentaires: Commentaire[] = [];   
  weatherInfo:any =null;
  favoris: string[] = [];

  ngOnInit(): void {
  const id = this.route.snapshot.paramMap.get('id');

  if (id) {
    this.mapService.getMonument().subscribe((data: MonumentArchitectural[]) => {
      
     
      let selected!: MonumentArchitectural ;
  
      for (let m of data) {
        if (m.id === id) {
          selected = m;
          break;
        }
      }
  
      this.monument = selected;
  
      if (this.monument) {
        this.commentaires = this.monument.commentaires;
  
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
    this.router.navigate(['/details', id]); 
  }
 


  isFavorite = false;

toggleFavorite(monument: MonumentArchitectural) {
  this.isFavorite = !this.isFavorite;
  if (this.isFavorite) {
    this.favservice.addFavorite(monument);
  } else {
    this.favservice.removeFavorite(monument.id);
  }
}

}