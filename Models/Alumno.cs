using System.ComponentModel.DataAnnotations;

namespace TallerConstruccionSoftware.Models
{
    public class Alumno
    {
        public int Id { get; set; }

        [Required, StringLength(100)]
        public string Nombre { get; set; }

        [Required, StringLength(100)]
        public string Apellido { get; set; }

        [EmailAddress]
        public string Email { get; set; }

        // Relación con Inscripciones (1 alumno puede tener muchas inscripciones)
        public ICollection<Inscripcion>? Inscripciones { get; set; }
    }
}
