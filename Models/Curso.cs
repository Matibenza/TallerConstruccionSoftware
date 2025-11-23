using System.ComponentModel.DataAnnotations;

namespace TallerConstruccionSoftware.Models
{
    public class Curso
    {
        public int Id { get; set; }

        [Required, StringLength(150)]
        public string Nombre { get; set; }

        [StringLength(300)]
        public string? Descripcion { get; set; }

        // Relación con Inscripciones (1 curso puede tener muchas inscripciones)
        public ICollection<Inscripcion>? Inscripciones { get; set; }
    }
}
