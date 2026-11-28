import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { Login } from './views/login/login';
import { NuevoProducto } from './views/nuevo-producto/nuevo-producto';
import { Productos } from './views/productos/productos';

export const routes: Routes = [
  { path: '', redirectTo: 'productos', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'productos', component: Productos, canActivate: [authGuard] },
  { path: 'nuevo-producto', component: NuevoProducto, canActivate: [authGuard] },
  { path: '**', redirectTo: 'productos' }
];
