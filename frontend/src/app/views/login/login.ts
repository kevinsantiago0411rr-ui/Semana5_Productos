import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login implements OnInit {
  private readonly _fb = inject(FormBuilder);
  private readonly _auth = inject(AuthService);
  private readonly _router = inject(Router);
  private readonly _route = inject(ActivatedRoute);

  readonly errorMsg = signal<string>('');
  readonly enviando = signal<boolean>(false);

  readonly frmLogin = this._fb.nonNullable.group({
    usuario: ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.minLength(4)]]
  });

  ngOnInit(): void {
    const motivo = this._route.snapshot.queryParamMap.get('motivo');
    if (motivo === 'sesion') {
      this.errorMsg.set('Tu sesión expiró o no has iniciado sesión. Ingresa nuevamente.');
    }
    this._auth.obtenerCsrf().subscribe({ error: () => {} });
  }

  ingresar(): void {
    if (this.frmLogin.invalid) {
      this.frmLogin.markAllAsTouched();
      return;
    }

    this.errorMsg.set('');
    this.enviando.set(true);
    const { usuario, password } = this.frmLogin.getRawValue();

    this._auth.login(usuario, password).subscribe({
      next: () => {
        this.enviando.set(false);
        this._router.navigate(['/productos']);
      },
      error: (err) => {
        this.enviando.set(false);
        if (err.status === 401) {
          this.errorMsg.set('Usuario o contraseña incorrectos.');
        } else if (err.status === 400) {
          this.errorMsg.set('Completa los campos requeridos correctamente.');
        } else {
          this.errorMsg.set('No se pudo conectar con el servidor.');
        }
      }
    });
  }
}
