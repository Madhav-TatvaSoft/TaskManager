import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import {
  RegisterRequest,
  LoginRequest,
  ValidateResponse,
} from '../models/auth.models';
import { map, tap, catchError } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { UserStoreService } from './user-store.service';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private userStoreService = inject(UserStoreService);
  private cookieService = inject(CookieService);

  // Register API call
  register(request: RegisterRequest) {
    return this.http.post(
      `${environment.apiBase}${environment.auth.register}`,
      request,
      { withCredentials: true }
    );
  }

  // Login API call
  login(payload: LoginRequest) {
    return this.http
      .post(`${environment.apiBase}${environment.auth.login}`, payload, {
        withCredentials: true,
      })
      .pipe(
        tap(() => {}),
        map(() => true)
      );
  }

  validate() {
    return this.http
      .get<ValidateResponse>(
        `${environment.apiBase}${environment.auth.validate}`,
        { withCredentials: true }
      )
      .pipe(
        tap((res) => {
          if (res.valid)
            this.userStoreService.set({
              userId: res.userId ?? null,
              username: res.username ?? null,
            });
        })
      );
  }

  logout(): Observable<any> {
    return this.http.post(`${environment.apiBase}${environment.auth.logout}`, "")
      .pipe(
        tap(() => {
          this.cookieService.delete('AuthToken', '/');
          this.userStoreService.clear();
          console.log('Logged out successfully');
        })
      );
  }

}
