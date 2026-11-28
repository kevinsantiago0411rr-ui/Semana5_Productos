using System.Security.Claims;
using backend.Models;
using backend.Services;
using Microsoft.AspNetCore.Antiforgery;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController(IAuthService authService, IAntiforgery antiforgery) : ControllerBase
{
    private const string AuthCookieName = "Semana5.AuthCookie";

    [HttpGet("csrf")]
    [AllowAnonymous]
    public IActionResult ObtenerTokenCsrf()
    {
        var tokens = antiforgery.GetAndStoreTokens(HttpContext);
        if (!string.IsNullOrEmpty(tokens.RequestToken))
        {
            Response.Cookies.Append("XSRF-TOKEN", tokens.RequestToken, new CookieOptions
            {
                HttpOnly = false,
                SameSite = SameSiteMode.Lax,
                Secure = Request.IsHttps,
                Path = "/"
            });
        }
        return Ok(new { csrfToken = tokens.RequestToken });
    }

    [HttpPost("login")]
    [AllowAnonymous]
    public async Task<IActionResult> Login([FromBody] LoginRequest request)
    {
        if (!ModelState.IsValid)
            return BadRequest(new { mensaje = "Datos de inicio de sesión inválidos." });

        var usuario = authService.ValidarCredenciales(request.Usuario, request.Password);
        if (usuario is null)
            return Unauthorized(new { mensaje = "Credenciales inválidas." });

        await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);

        var claims = new List<Claim>
        {
            new(ClaimTypes.Name, usuario.Usuario),
            new(ClaimTypes.Role, usuario.Rol)
        };

        var identity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);
        var principal = new ClaimsPrincipal(identity);

        await HttpContext.SignInAsync(
            CookieAuthenticationDefaults.AuthenticationScheme,
            principal,
            new AuthenticationProperties
            {
                IsPersistent = false,
                ExpiresUtc = DateTimeOffset.UtcNow.AddMinutes(30),
                AllowRefresh = true
            });

        return Ok(new
        {
            autenticado = true,
            usuario = usuario.Usuario,
            rol = usuario.Rol
        });
    }

    [HttpPost("logout")]
    [Authorize]
    public async Task<IActionResult> Logout()
    {
        await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);

        Response.Cookies.Delete(AuthCookieName, new CookieOptions
        {
            Path = "/",
            HttpOnly = true,
            SameSite = SameSiteMode.Lax,
            Secure = Request.IsHttps
        });

        return Ok(new { mensaje = "Sesión cerrada correctamente." });
    }

    [HttpGet("estado")]
    [Authorize]
    public IActionResult Estado()
    {
        var nombre = User.Identity?.Name ?? string.Empty;
        var rol = User.FindFirst(ClaimTypes.Role)?.Value ?? "Usuario";
        return Ok(new
        {
            autenticado = true,
            usuario = nombre,
            rol
        });
    }
}
