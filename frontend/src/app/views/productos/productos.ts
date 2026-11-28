import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { ICrearProducto, IProducto } from '../../interfases/iproducto';
import { AuthService } from '../../services/auth';
import { ProductoService } from '../../services/producto';

@Component({
  selector: 'app-productos',
  imports: [RouterLink, FormsModule],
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
  readonly editandoId = signal<number | null>(null);
  readonly guardandoEdicion = signal<boolean>(false);

  readonly etiquetaUsuario = computed(() => {
    const u: unknown = this.usuario();
    if (!u) return '';
    if (typeof u === 'string') {
      return u.trim().toLowerCase() === 'admin' ? 'Santiago Rodriguez' : u;
    }
    if (typeof u === 'object') {
      const obj = u as Record<string, unknown>;
      const rawNombre = obj['usuario'] ?? obj['nombre'] ?? obj['username'] ?? obj['user'] ?? '';
      const rawRol = obj['rol'] ?? obj['role'] ?? '';
      const nombreStr = String(rawNombre).trim();
      const nombreFormateado = nombreStr.toLowerCase() === 'admin' ? 'Santiago Rodriguez' : nombreStr;
      const rolStr = String(rawRol).trim();
      if (nombreFormateado && rolStr) return `${nombreFormateado} (${rolStr})`;
      if (nombreFormateado) return nombreFormateado;
      if (rolStr) return rolStr;
    }
    return '';
  });

  formEdicion: ICrearProducto = {
    nombre: '',
    categoria: '',
    precio: 0,
    stock: 0
  };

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

  iniciarEdicion(prod: IProducto): void {
    this.errorMsg.set('');
    this.editandoId.set(prod.id ?? null);
    this.formEdicion = {
      nombre: prod.nombre,
      categoria: prod.categoria,
      precio: prod.precio,
      stock: prod.stock
    };
  }

  cancelarEdicion(): void {
    this.editandoId.set(null);
    this.guardandoEdicion.set(false);
  }

  guardarEdicion(id: number): void {
    if (!id) return;
    this.errorMsg.set('');
    this.guardandoEdicion.set(true);
    this._productoService.actualizar(id, {
      nombre: this.formEdicion.nombre.trim(),
      categoria: this.formEdicion.categoria.trim(),
      precio: Number(this.formEdicion.precio),
      stock: Number(this.formEdicion.stock)
    }).subscribe({
      next: () => {
        this.guardandoEdicion.set(false);
        this.editandoId.set(null);
      },
      error: (err) => {
        this.guardandoEdicion.set(false);
        if (err.status !== 401) {
          this.errorMsg.set('No se pudo actualizar el producto.');
        }
      }
    });
  }

  eliminarProducto(prod: IProducto): void {
    const id = prod.id;
    if (!id) return;
    if (!confirm(`¿Eliminar "${prod.nombre}"?`)) {
      return;
    }
    this.errorMsg.set('');
    this._productoService.eliminar(id).subscribe({
      error: (err) => {
        if (err.status !== 401) {
          this.errorMsg.set('No se pudo eliminar el producto.');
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
