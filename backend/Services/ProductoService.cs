using backend.Models;

namespace backend.Services;

public class ProductoService : IProductoService
{
    private readonly object _lock = new();
    private readonly List<Producto> _productos =
    [
        new Producto { Id = 1, Nombre = "Teclado Mecánico", Categoria = "Periféricos", Precio = 45.00m, Stock = 12 },
        new Producto { Id = 2, Nombre = "Mouse Inalámbrico", Categoria = "Periféricos", Precio = 19.50m, Stock = 25 }
    ];
    private int _siguienteId = 3;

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
            return nuevo;
        }
    }
}
