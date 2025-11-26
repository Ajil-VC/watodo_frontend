import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Result } from '../core/types/core.types';
import { User } from '../core/types/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);
  constructor() { }

  signUp(email: string, password: string): Observable<Result<User>> {
    return this.http.post<Result<User>>(`${environment.apiURL}signup`, { email, password });
  }

  signIn(email: string, password: string): Observable<Result<User>> {
    return this.http.post<Result<User>>(`${environment.apiURL}login`, { email, password });
  }
  
}
