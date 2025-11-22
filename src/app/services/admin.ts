import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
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

  
  login(id:string,email: string, motDePasse: string): Observable<boolean> {
    let reponse=true;
    this.http.get<Admin[]>(apiUrl).subscribe(admins=>{
      for(let p of admins){
        if(p.id==id && p.email==email && p.motDePasse==motDePasse){
          reponse=true;
          break;
        }
      }




      if(reponse){
        localStorage.setItem('state','connected');
       
      }else{
        localStorage.setItem('state','disconnected');
      }

    });
    return of (reponse);

    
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
