using backend.Models;

namespace backend.Services;

public interface IProductoService
{
    IEnumerable<Producto> ObtenerTodos();
    Producto Crear(CrearProductoDto dto);
    Producto? Actualizar(int id, CrearProductoDto dto);
    bool Eliminar(int id);
}
