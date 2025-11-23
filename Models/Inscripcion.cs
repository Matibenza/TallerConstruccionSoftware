using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace TallerConstruccionSoftware.Models
{
    public class Inscripcion
    {
        public int Id { get; set; }

        [Required]
        public DateTime Fecha { get; set; } = DateTime.Now;

        // Claves foráneas
        [ForeignKey("Alumno")]
        public int IdAlumno { get; set; }

        [ForeignKey("Curso")]
        public int IdCurso { get; set; }

        // Relaciones
        public Alumno? Alumno { get; set; }
        public Curso? Curso { get; set; }
    }
}
