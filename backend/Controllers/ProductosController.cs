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

    [HttpPut("{id:int}")]
    public ActionResult<Producto> Actualizar(int id, [FromBody] CrearProductoDto dto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var actualizado = productoService.Actualizar(id, dto);
        if (actualizado is null)
            return NotFound(new { mensaje = "Producto no encontrado." });

        return Ok(actualizado);
    }

    [HttpDelete("{id:int}")]
    public IActionResult Eliminar(int id)
    {
        var eliminado = productoService.Eliminar(id);
        if (!eliminado)
            return NotFound(new { mensaje = "Producto no encontrado." });

        return NoContent();
    }
}
