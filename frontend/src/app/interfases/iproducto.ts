export interface IProducto {
  id?: number;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
}

export interface ICrearProducto {
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
}

export interface IUsuarioSesion {
  autenticado: boolean;
  usuario: string;
  rol: string;
}
