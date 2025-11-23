import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MonumentArchitectural } from './monument-architectural';
const API_URL="http://localhost:3000/monuments";

@Injectable({
  providedIn: 'root',
})
export class Mapservice {
  private readonly http:HttpClient = inject(HttpClient);

  




  public getMonument(): Observable<MonumentArchitectural[]> {
    return this.http.get<MonumentArchitectural[]>(API_URL);
  }
  public getLocalisations(): Observable<any[]> {
    return this.http.get<any[]>("http://localhost:3000/localisations");
}
public getStylesArchitecturaux(): Observable<{ id: string; nom: string; origine: string; caracteristiques: string }[]> {
  return this.http.get<{ id: string; nom: string; origine: string; caracteristiques: string }[]>("http://localhost:3000/stylesArchitecturaux");
}

  
  


 
  public addMonument(p: MonumentArchitectural): Observable<MonumentArchitectural> {
    return this.http.post<MonumentArchitectural>(API_URL, p);
  }

  
  public updateMonument(id: string, p: MonumentArchitectural): Observable<MonumentArchitectural> {
    return this.http.put<MonumentArchitectural>(`${API_URL}/${id}`, p);
  }

 
  public deleteMonument(id: string): Observable<void> {
    return this.http.delete<void>(`${API_URL}/${id}`);
  }


           














  
}
