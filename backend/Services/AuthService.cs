namespace backend.Services;

public class AuthService : IAuthService
{
    private const string UsuarioDemo = "admin";
    private const string PasswordDemo = "Admin123!";

    public UsuarioSesion? ValidarCredenciales(string usuario, string password)
    {
        if (string.IsNullOrWhiteSpace(usuario) || string.IsNullOrWhiteSpace(password))
            return null;

        if (string.Equals(usuario.Trim(), UsuarioDemo, StringComparison.OrdinalIgnoreCase)
            && password == PasswordDemo)
        {
            return new UsuarioSesion(UsuarioDemo, "Admin");
        }

        return null;
    }
}
