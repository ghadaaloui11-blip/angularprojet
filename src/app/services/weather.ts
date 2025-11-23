import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Weather {
  private readonly http = inject(HttpClient);
  private apiKey = '9ebe2bf3646387514d77236a86cea83f';
  private apiUrl = 'https://api.openweathermap.org/data/2.5/weather';
  getWeather(city: string): Observable<any> {
    const url = `${this.apiUrl}?q=${city}&appid=${this.apiKey}&units=metric&lang=fr`;
    return this.http.get(url);
  }
}
