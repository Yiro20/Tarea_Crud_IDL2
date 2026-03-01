import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Trabajo } from '../../models/trabajo/trabajo.model';

@Injectable({ providedIn: 'root' })
export class TrabajoService {
  http = inject(HttpClient);
  private apiUrl = 'https://localhost:7000/api/Trabajo';

  getAll(): Observable<Trabajo[]> {
    return this.http.get<Trabajo[]>(this.apiUrl);
  }

  create(data: Trabajo): Observable<Trabajo> {
    return this.http.post<Trabajo>(this.apiUrl, data);
  }

  update(data: Trabajo): Observable<Trabajo> {
    return this.http.put<Trabajo>(this.apiUrl, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
