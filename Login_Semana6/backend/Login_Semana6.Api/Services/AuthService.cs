using Login_Semana6.Api.Dtos;
using Login_Semana6.Api.Models;

namespace Login_Semana6.Api.Services
{
    public class AuthService : IAuthService
    {
        private readonly List<Usuario> _usuarios = new()
        {
            new Usuario
            {
                Id = 1,
                NombreUsuario = "admin",
                Password = "12345",
                NombreCompleto = "Administrador del Sistema"
            },
            new Usuario
            {
                Id = 2,
                NombreUsuario = "bryan",
                Password = "12345",
                NombreCompleto = "Bryan Medina"
            }
        };

        public LoginResponseDto Login(LoginRequestDto request)
        {
            var usuario = _usuarios.FirstOrDefault(u =>
                u.NombreUsuario == request.NombreUsuario &&
                u.Password == request.Password);

            if (usuario == null)
            {
                return new LoginResponseDto
                {
                    Exito = false,
                    Mensaje = "Usuario o contraseña incorrectos"
                };
            }

            return new LoginResponseDto
            {
                Exito = true,
                Mensaje = "Login correcto",
                NombreUsuario = usuario.NombreUsuario,
                NombreCompleto = usuario.NombreCompleto
            };
        }

        public bool ValidarSesion(string nombreUsuario)
        {
            return _usuarios.Any(u => u.NombreUsuario == nombreUsuario);
        }
    }
}