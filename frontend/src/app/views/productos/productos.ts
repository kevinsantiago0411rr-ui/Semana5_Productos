import { Component, OnInit, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { ProductoService } from '../../services/producto';

@Component({
  selector: 'app-productos',
  imports: [RouterLink],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos implements OnInit {
  private readonly _productoService = inject(ProductoService);
  private readonly _authService = inject(AuthService);
  private readonly _router = inject(Router);

  readonly productos = this._productoService.productos;
  readonly cargando = this._productoService.cargando;
  readonly usuario = this._authService.usuarioActual;
  readonly errorMsg = signal<string>('');

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.errorMsg.set('');
    this._productoService.obtenerTodos().subscribe({
      error: (err) => {
        if (err.status !== 401) {
          this.errorMsg.set('Ocurrió un error al cargar los productos.');
        }
      }
    });
  }

  cerrarSesion(): void {
    this._authService.logout().subscribe({
      next: () => this._router.navigate(['/login']),
      error: () => this._router.navigate(['/login'])
    });
  }
}
