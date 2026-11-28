using backend.Models;
using backend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ProductosController(IProductoService productoService) : ControllerBase
{
    [HttpGet]
    public ActionResult<IEnumerable<Producto>> GetTodos()
    {
        var lista = productoService.ObtenerTodos();
        return Ok(lista);
    }

    [HttpPost]
    public ActionResult<Producto> Crear([FromBody] CrearProductoDto dto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var creado = productoService.Crear(dto);
        return CreatedAtAction(nameof(GetTodos), new { id = creado.Id }, creado);
    }
}
