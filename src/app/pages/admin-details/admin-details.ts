import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-admin-details',
  imports: [],
  templateUrl: './admin-details.html',
  styleUrl: './admin-details.css',
})
export class AdminDetails {
  @Input() admin!: { 
    nom: string; 
    email: string; 
    role: string; 
    avatar: string 
  };

}
