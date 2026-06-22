using Login_Semana6.Api.Dtos;

namespace Login_Semana6.Api.Services
{
    public interface IAuthService
    {
        LoginResponseDto Login(LoginRequestDto request);
        bool ValidarSesion(string nombreUsuario);
    }
}