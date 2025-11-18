import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http'; // 👈 Usa HttpClient, no _HttpClient

@Injectable({ providedIn: 'root' })
export class ModelService {
  private apiUrl = 'http://127.0.0.1:5000/predict-deeplab'; // URL de tu backend Flask

  constructor(private http: HttpClient) {}

  predict(formData: FormData): Observable<any> {
    return this.http.post<any>(this.apiUrl, formData);
  }
}
