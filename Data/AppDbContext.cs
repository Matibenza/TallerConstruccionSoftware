using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using TallerConstruccionSoftware.Models;

namespace TallerConstruccionSoftware.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        // Acá después agregás tus tablas (DbSet)
        public DbSet<Alumno> Alumnos { get; set; }
        public DbSet<Curso> Cursos { get; set; }
        public DbSet<Inscripcion> Inscripciones { get; set; }
    }
}
