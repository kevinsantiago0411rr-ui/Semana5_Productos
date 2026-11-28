import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, catchError, map, of, tap } from 'rxjs';
import { IUsuarioSesion } from '../interfases/iproducto';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly _http = inject(HttpClient);
  private readonly _apiUrl = 'http://localhost:5247/api/auth';

  readonly usuarioActual = signal<IUsuarioSesion | null>(null);
  readonly cargando = signal<boolean>(false);

  obtenerCsrf(): Observable<unknown> {
    return this._http.get(`${this._apiUrl}/csrf`, { withCredentials: true });
  }

  login(usuario: string, password: string): Observable<IUsuarioSesion> {
    this.cargando.set(true);
    return this._http
      .post<IUsuarioSesion>(
        `${this._apiUrl}/login`,
        { usuario, password },
        { withCredentials: true }
      )
      .pipe(
        tap((sesion) => {
          this.usuarioActual.set(sesion);
          this.cargando.set(false);
        }),
        map((sesion) => sesion)
      );
  }

  logout(): Observable<unknown> {
    return this._http
      .post(`${this._apiUrl}/logout`, {}, { withCredentials: true })
      .pipe(
        tap(() => this.usuarioActual.set(null))
      );
  }

  verificarSesion(): Observable<boolean> {
    return this._http
      .get<IUsuarioSesion>(`${this._apiUrl}/estado`, { withCredentials: true })
      .pipe(
        tap((sesion) => this.usuarioActual.set(sesion)),
        map(() => true),
        catchError(() => {
          this.usuarioActual.set(null);
          return of(false);
        })
      );
  }
}
