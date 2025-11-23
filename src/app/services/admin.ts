import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, of } from 'rxjs';
import { Admin } from '../admin';

const apiUrl = 'http://localhost:3000/admins'; 
@Injectable({
  providedIn: 'root',
})
export class AdminService {


 private readonly  http: HttpClient=inject(HttpClient);


  getAdmins(): Observable<Admin[]> {
    return this.http.get<Admin[]>(apiUrl);
  }

  getAdminid(id:string): Observable<Admin> {
    return this.http.get<Admin>(`${apiUrl}/${id}`);
  }

  
  login(id: string, email: string, motDePasse: string): Observable<boolean> {
    return this.http.get<Admin[]>(apiUrl).pipe(
      map(admins => {
        const found = admins.some(p => p.id === id && p.email === email && p.motDePasse === motDePasse);
  
        if (found) {
          localStorage.setItem('state', 'connected');
        } else {
          localStorage.setItem('state', 'disconnected');
        }
  
        return found;
      })
    );
  }
  


  updatePassword(oldPassword: string, newPassword: string): Observable<Admin> {
 
    return this.http.patch<Admin>(
      `${apiUrl}?motDePasse=${oldPassword}`, { motDePasse: newPassword }
    );
  }
  

  logout(){
    localStorage.setItem('state','disconnected');
  }
}
