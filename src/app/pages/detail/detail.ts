import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Mapservice } from '../../services/mapservice';
import { Commentaire, MonumentArchitectural } from '../../services/monument-architectural';


@Component({
  selector: 'app-detail',
  imports: [RouterLink],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail implements OnInit {

  private readonly mapService = inject(Mapservice);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  monument?: MonumentArchitectural;      // le monument sélectionné
  commentaires: Commentaire[] = [];      // ses commentaires

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id'); // récupérer l'ID depuis l'URL

    if (id) {
      this.mapService.getMonument().subscribe((data: MonumentArchitectural[]) => {
        // Trouver le monument correspondant à l'ID
        this.monument = data.find(m => m.id === id);

        if (this.monument) {
          this.commentaires = this.monument.commentaires; // récupérer ses commentaires
        }
      });
    }
  }

  onAfficher(id: string) {
    this.router.navigate(['/details', id]); // navigation vers la page de détail
  }
}