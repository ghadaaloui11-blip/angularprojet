import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Commentaire, MonumentArchitectural } from '../../services/monument-architectural';
import { Photo } from '../../photo';
import { Mapservice } from '../../services/mapservice';
import { CapitalizePipe } from '../../capitalize-pipe';
import { UpperCasePipe } from '@angular/common';


@Component({
  selector: 'app-map',
  imports: [RouterLink,CapitalizePipe,UpperCasePipe],
  templateUrl: './map.html',
  styleUrl: './map.css',
})
export class Map implements OnInit {
  private readonly testservice : Mapservice =inject (Mapservice);
  private readonly router = inject(Router);



  monuments:MonumentArchitectural[]=[];
  commentaires:Commentaire[]=[];
  photo:Photo[]=[];
  
  ngOnInit(): void {
    this.testservice.getMonument().subscribe(data => {
      this.monuments = data;
    
    });
  }
  onAfficher(id: String) {
    this.router.navigate(['/details', id]);
  }
  
}
