namespace Login_Semana6.Api.Models
{
    public class Usuario
    {
        public int Id { get; set; }

        public string NombreUsuario { get; set; } = string.Empty;

        public string Password { get; set; } = string.Empty;

        public string NombreCompleto { get; set; } = string.Empty;
    }
}