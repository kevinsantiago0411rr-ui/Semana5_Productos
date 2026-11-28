namespace backend.Services;

public record UsuarioSesion(string Usuario, string Rol);

public interface IAuthService
{
    UsuarioSesion? ValidarCredenciales(string usuario, string password);
}
