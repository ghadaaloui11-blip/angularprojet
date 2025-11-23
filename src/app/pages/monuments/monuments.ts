import { Component, inject, OnInit } from '@angular/core';
import { AdminService } from '../../services/admin';
import { Router } from '@angular/router';
import { Mapservice } from '../../services/mapservice';
import { MonumentArchitectural } from '../../services/monument-architectural';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-monuments',
  imports: [ReactiveFormsModule],
  templateUrl: './monuments.html',
  styleUrl: './monuments.css',
})
export class Monuments implements OnInit {
  admin:AdminService=inject(AdminService);
  router:Router=inject(Router);
  service: Mapservice=inject(Mapservice);
  fb:FormBuilder = inject(FormBuilder);

  monuments: MonumentArchitectural[] = [];
  changeForm!: FormGroup;
  showMonuments: boolean = false;
  ngOnInit(): void {
   
    this.service.getMonument().subscribe(data => {
      this.monuments = data;
    });

   
    this.changeForm = this.fb.group({
      search:[''],
      id: [''],
      nom: [''],
      region: [''],
      localisation: [''],
      style: [''],
      photo: [''],
      ouvert: [''],
      dateConstruction: [''],
      prixVisite: [''],
      description: [''],
      commentaires: this.fb.control([]),

      
      idmodif: [''],
      idsupp: [''],

    
      mdp: [''],
      newmdp: [''],

      idupdate:[''],
      nomupdate: [''],
      regionupdate: [''],
      localisationupdate: [''],
      styleupdate: [''],
      photoupdate: [''],
      ouvertupdate: [''],
      dateConstructionupdate: [''],
      prixVisiteupdate: [''],
      descriptionupdate: [''],
    });
  }
  onViewMonuments() {
  this.service.getMonument().subscribe(data => {
    this.monuments = data;
    this.showMonuments = true;
  });
}
  onCloseMonuments(){
    this.showMonuments = false;
  }
 

  onSubmit() {
    console.log(this.changeForm.value);
  }

  onDisconnect() {
    this.admin.logout();
    this.router.navigate(['/login']);
  }

  onDeleteMonument() {
    const id = this.changeForm.get('idsupp')?.value;
    if (!id) return alert('ID requis pour supprimer');

    this.service.deleteMonument(id).subscribe(() => {
      this.monuments = this.monuments.filter(m => m.id !== id);
      alert('Monument supprimé !');
    });
  }

  onUpdatePassword() {
    const oldPassword = this.changeForm.get('mdp')?.value;
    const newPassword = this.changeForm.get('newmdp')?.value;

    if (!oldPassword) return alert('Veuillez entrer le mot de passe actuel !');
    if (!newPassword) return alert('Veuillez entrer le nouveau mot de passe !');

    this.admin.updatePassword(oldPassword, newPassword).subscribe({
      next: () => {
        alert('Mot de passe modifié !');
        this.changeForm.get('mdp')?.reset();
        this.changeForm.get('newmdp')?.reset();
      },
      error: () => alert('Ancien mot de passe incorrect ou erreur serveur')
    });
  }

  onAddMonument() {
    const formData = this.changeForm.value as MonumentArchitectural;
  
   
    const vides =
      !formData.nom &&
      !formData.region &&
      !formData.localisation &&
      !formData.style &&
      !formData.photo &&
      !formData.ouvert &&
      !formData.dateConstruction &&
      !formData.prixVisite &&
      !formData.description;
  
    if (vides) {
      alert("Veuillez remplir au moins un champ pour ajouter un monument !");
      return;
    }
  
    this.service.addMonument(formData).subscribe(added => {
      this.monuments.push(added);
      alert('Monument ajouté !');
      this.changeForm.reset();
    });
  }
  
  onEditMonument() {
    const id = this.changeForm.get('idmodif')?.value;
    if (!id) {
      alert("ID obligatoire pour modifier !");
      return;
    }
  
    let monument!: MonumentArchitectural ;
    for (let i = 0; i < this.monuments.length; i++) {
      if (this.monuments[i].id === id) {
        monument = this.monuments[i];
        break;
      }
    }
  
    if (!monument) {
      alert("Monument introuvable !");
      return;
    }
  
  
    const nom = this.changeForm.get('nomupdate')?.value;
    const region = this.changeForm.get('regionupdate')?.value;
    const localisation = this.changeForm.get('localisationupdate')?.value;
    const style = this.changeForm.get('styleupdate')?.value;
    const photo = this.changeForm.get('photoupdate')?.value;
    const ouvert = this.changeForm.get('ouvertupdate')?.value;
    const dateConstruction = this.changeForm.get('dateConstructionupdate')?.value;
    const prixVisite = this.changeForm.get('prixVisiteupdate')?.value;
    const description = this.changeForm.get('descriptionupdate')?.value;
  
   
    if (!nom && !region && !localisation && !style && !photo && !ouvert && !dateConstruction && !prixVisite && !description) {
      alert("Veuillez remplir au moins un champ à mettre à jour !");
      return;
    }
  
    
    const updatedData: MonumentArchitectural = {
      id: monument.id,
      nom: nom || monument.nom,
      region: region || monument.region,
      localisation: localisation || monument.localisation,
      style: style || monument.style,
      photo: photo || monument.photo,
      ouvert: ouvert !== undefined ? ouvert === 'true' : monument.ouvert,
      dateConstruction: dateConstruction ? new Date(dateConstruction) : monument.dateConstruction,
      prixVisite: prixVisite !== undefined ? Number(prixVisite) : monument.prixVisite,
      description: description || monument.description,
      commentaires: monument.commentaires
    };
  
    this.service.updateMonument(id, updatedData).subscribe(updated => {
      for (let i = 0; i < this.monuments.length; i++) {
        if (this.monuments[i].id === id) {
          this.monuments[i] = updated;
          break;
        }
      }
  
      alert("Monument modifié !");
    });
  }

  
  searchedMonuments: MonumentArchitectural[] = []; 
  searchMode: boolean = false;                     
  
  onSearch(): void {
    const text = (this.changeForm.get('search')?.value || '').toLowerCase().trim();
    this.searchedMonuments = [];
  
    if (!text) {
      this.searchMode = false;
      return;
    }
  
    for (let i = 0; i < this.monuments.length; i++) {
      const m = this.monuments[i];
      const fields = [m.nom, m.region, m.style];
  
      for (let f = 0; f < fields.length; f++) {
        const field = (fields[f] || '').toLowerCase();
        let match = false;
  
        
        for (let j = 0; j <= field.length - text.length; j++) {
          let k = 0;
          while (k < text.length && field[j + k] === text[k]) k++;
          if (k === text.length) {
            match = true;
            break;
          }
        }
  
        if (match) {
          this.searchedMonuments.push(m);
          break;
        }
      }
    }
  
    this.searchMode = true;
  }
  
  
   
  }


