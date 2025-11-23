using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TallerConstruccionSoftware.Data;
using TallerConstruccionSoftware.Models;

namespace TallerConstruccionSoftware.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class InscripcionesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public InscripcionesController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Inscripciones
        [HttpGet]
        public async Task<ActionResult<IEnumerable<object>>> GetInscripciones()
        {
            var inscripciones = await _context.Inscripciones
                .Include(i => i.Alumno)
                .Include(i => i.Curso)
                 .Select(i => new
                 {
                     i.Id,
                     Fecha = i.Fecha.ToString("yyyy-MM-dd"),
                     Alumno = i.Alumno != null ? $"{i.Alumno.Nombre} {i.Alumno.Apellido}" : "",
                     Curso = i.Curso != null ? i.Curso.Nombre : ""
                 })
                .ToListAsync();

            return Ok(inscripciones);
        }

        // GET: api/Inscripciones/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Inscripcion>> GetInscripcion(int id)
        {
            var inscripcion = await _context.Inscripciones
                .Include(i => i.Alumno)
                .Include(i => i.Curso)
                .FirstOrDefaultAsync(i => i.Id == id);

            if (inscripcion == null)
                return NotFound();

            return Ok(inscripcion);
        }

        // POST: api/Inscripciones
        [HttpPost]
        public async Task<ActionResult<Inscripcion>> PostInscripcion(Inscripcion inscripcion)
        {
            _context.Inscripciones.Add(inscripcion);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetInscripcion), new { id = inscripcion.Id }, inscripcion);
        }

        // PUT: api/Inscripciones/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutInscripcion(int id, Inscripcion inscripcion)
        {
            if (id != inscripcion.Id)
                return BadRequest();

            _context.Entry(inscripcion).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_context.Inscripciones.Any(e => e.Id == id))
                    return NotFound();
                else
                    throw;
            }

            return NoContent();
        }

        // DELETE: api/Inscripciones/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteInscripcion(int id)
        {
            var inscripcion = await _context.Inscripciones.FindAsync(id);
            if (inscripcion == null)
                return NotFound();

            _context.Inscripciones.Remove(inscripcion);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
