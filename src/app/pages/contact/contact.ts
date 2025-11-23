import { Component } from '@angular/core';
import { AdminDetails } from '../admin-details/admin-details';

@Component({
  selector: 'app-contact',
  imports: [AdminDetails],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  admins = [
    {
      nom: 'Ghada Aloui',
      email: 'ghadaaloui11@gmail.com',
      role: 'Administrateur',
      avatar: 'public/al.jpg'
    },
    {
      nom: 'Ghada Douda',
      email: 'ghadadouda777@gmail.com',
      role: 'Administrateur',
      avatar: 'public/bou.jpg'
    }
  ];

  selectedAdmin = this.admins[0]; 

  constructor() {}

  ngOnInit(): void {}

  selectAdmin(admin: any) {
    this.selectedAdmin = admin;
  }
}
