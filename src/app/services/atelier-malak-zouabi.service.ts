import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AtelierMalakZouabi } from '../models/atelier-malak-zouabi';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AtelierMalakZouabiService {
  private apiUrl = 'http://localhost:3000/ateliers';

  constructor(private http: HttpClient) {}

  getAteliers(): Observable<AtelierMalakZouabi[]> {
    return this.http.get<AtelierMalakZouabi[]>(this.apiUrl);
  }

  getAtelierById(id: string): Observable<AtelierMalakZouabi> {
    return this.http.get<AtelierMalakZouabi>(`${this.apiUrl}/${id}`);
  }

  addAtelier(atelier: AtelierMalakZouabi): Observable<AtelierMalakZouabi> {
    return this.http.post<AtelierMalakZouabi>(this.apiUrl, atelier);
  }

  updateAtelier(atelier: AtelierMalakZouabi): Observable<AtelierMalakZouabi> {
    return this.http.put<AtelierMalakZouabi>(`${this.apiUrl}/${atelier.id}`, atelier);
  }

  deleteAtelier(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
