import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ICrearProducto, IProducto } from '../interfases/iproducto';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private readonly _http = inject(HttpClient);
  private readonly _apiUrl = 'http://localhost:5247/api/productos';

  readonly productos = signal<IProducto[]>([]);
  readonly cargando = signal<boolean>(false);

  obtenerTodos(): Observable<IProducto[]> {
    this.cargando.set(true);
    return this._http
      .get<IProducto[]>(this._apiUrl, { withCredentials: true })
      .pipe(
        tap({
          next: (lista) => {
            this.productos.set(lista);
            this.cargando.set(false);
          },
          error: () => this.cargando.set(false)
        })
      );
  }

  insertar(producto: ICrearProducto): Observable<IProducto> {
    return this._http
      .post<IProducto>(this._apiUrl, producto, { withCredentials: true })
      .pipe(
        tap((creado) => {
          this.productos.update((actual) => [creado, ...actual]);
        })
      );
  }
}
