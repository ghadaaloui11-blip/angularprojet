import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenement } from '../evenement';
import { Localisation } from '../localisation';
import { Meteo } from '../meteo';
import { Commentaire, MonumentArchitectural } from '../services/monument-architectural';
import { Photo } from '../photo';
import { Statistique } from '../statistique';
import { StyleArchitectural } from '../style-architectural';
import { Utilisateur } from '../utilisateur';

@Component({
  selector: 'app-menu',
  imports: [RouterLink],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
  event:Evenement[]=[];
  localisations:Localisation[]=[];
  meteos:Meteo[]=[];
  monument:MonumentArchitectural[]=[];
  commentaires:Commentaire[]=[];
  photo:Photo[]=[];
  statistique:Statistique[]=[];
  style:StyleArchitectural[]=[];
  user:Utilisateur[]=[];
  



  
  


  

}
