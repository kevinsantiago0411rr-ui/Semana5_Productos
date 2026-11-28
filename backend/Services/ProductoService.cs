using backend.Models;

namespace backend.Services;

public class ProductoService : IProductoService
{
    private readonly object _lock = new();
    private readonly List<Producto> _productos = [];
    private int _siguienteId = 1;

    public IEnumerable<Producto> ObtenerTodos()
    {
        lock (_lock)
        {
            return _productos.Select(p => new Producto
            {
                Id = p.Id,
                Nombre = p.Nombre,
                Categoria = p.Categoria,
                Precio = p.Precio,
                Stock = p.Stock
            }).ToList();
        }
    }

    public Producto Crear(CrearProductoDto dto)
    {
        lock (_lock)
        {
            var nuevo = new Producto
            {
                Id = _siguienteId++,
                Nombre = dto.Nombre.Trim(),
                Categoria = dto.Categoria.Trim(),
                Precio = dto.Precio,
                Stock = dto.Stock
            };
            _productos.Add(nuevo);
            return new Producto
            {
                Id = nuevo.Id,
                Nombre = nuevo.Nombre,
                Categoria = nuevo.Categoria,
                Precio = nuevo.Precio,
                Stock = nuevo.Stock
            };
        }
    }

    public Producto? Actualizar(int id, CrearProductoDto dto)
    {
        lock (_lock)
        {
            var prod = _productos.FirstOrDefault(p => p.Id == id);
            if (prod is null)
                return null;

            prod.Nombre = dto.Nombre.Trim();
            prod.Categoria = dto.Categoria.Trim();
            prod.Precio = dto.Precio;
            prod.Stock = dto.Stock;

            return new Producto
            {
                Id = prod.Id,
                Nombre = prod.Nombre,
                Categoria = prod.Categoria,
                Precio = prod.Precio,
                Stock = prod.Stock
            };
        }
    }

    public bool Eliminar(int id)
    {
        lock (_lock)
        {
            var prod = _productos.FirstOrDefault(p => p.Id == id);
            if (prod is null)
                return false;

            _productos.Remove(prod);
            return true;
        }
    }
}
