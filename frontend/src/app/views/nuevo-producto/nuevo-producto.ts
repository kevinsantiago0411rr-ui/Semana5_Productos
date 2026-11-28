import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { ProductoService } from '../../services/producto';

@Component({
  selector: 'app-nuevo-producto',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './nuevo-producto.html',
  styleUrl: './nuevo-producto.css'
})
export class NuevoProducto implements OnInit {
  private readonly _fb = inject(FormBuilder);
  private readonly _productoService = inject(ProductoService);
  private readonly _authService = inject(AuthService);
  private readonly _router = inject(Router);

  readonly errorMsg = signal<string>('');
  readonly guardando = signal<boolean>(false);

  readonly frmProducto = this._fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    categoria: ['', [Validators.required, Validators.minLength(3)]],
    precio: [0.01, [Validators.required, Validators.min(0.01)]],
    stock: [0, [Validators.required, Validators.min(0)]]
  });

  ngOnInit(): void {
    this._authService.obtenerCsrf().subscribe({ error: () => {} });
  }

  grabar(): void {
    if (this.frmProducto.invalid) {
      this.frmProducto.markAllAsTouched();
      return;
    }

    this.errorMsg.set('');
    this.guardando.set(true);
    const datos = this.frmProducto.getRawValue();

    this._productoService.insertar(datos).subscribe({
      next: () => {
        this.guardando.set(false);
        this.frmProducto.reset({ nombre: '', categoria: '', precio: 0.01, stock: 0 });
        this._router.navigate(['/productos']);
      },
      error: (err) => {
        this.guardando.set(false);
        if (err.status === 400) {
          this.errorMsg.set('Revisa los datos ingresados: todos los campos deben cumplir las reglas.');
        } else if (err.status === 403) {
          this.errorMsg.set('Validación de seguridad CSRF/XSRF rechazada. Recarga la página.');
        } else if (err.status !== 401) {
          this.errorMsg.set('Ocurrió un error al guardar el producto.');
        }
      }
    });
  }
}
