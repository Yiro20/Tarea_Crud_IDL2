using DtoModel.Trabajo;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Mvc.Bussnies.trabajo;

namespace Mvc.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [AllowAnonymous]
    public class TrabajoController : ControllerBase
    {
        private readonly ITrabajoBussnies _trabajoBussnies;

        public TrabajoController(ITrabajoBussnies trabajoBussnies)
        {
            _trabajoBussnies = trabajoBussnies;
        }

        [HttpGet]
        public async Task<ActionResult<List<TrabajoDto>>> GetAll()
            => Ok(await _trabajoBussnies.GetAll());

        [HttpGet("{id}")]
        public async Task<ActionResult<TrabajoDto>> GetById(int id)
        {
            var trabajo = await _trabajoBussnies.GetById(id);
            if (trabajo == null) return NotFound(new { message = "Trabajo no encontrado" });
            return Ok(trabajo);
        }

        [HttpPost]
        public async Task<ActionResult<TrabajoDto>> Create([FromBody] TrabajoDto request)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            var trabajo = await _trabajoBussnies.Create(request);
            return CreatedAtAction(nameof(GetById), new { id = trabajo.Id }, trabajo);
        }

        [HttpPut]
        public async Task<ActionResult<TrabajoDto>> Update([FromBody] TrabajoDto request)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            var trabajo = await _trabajoBussnies.Update(request);
            if (trabajo == null) return NotFound(new { message = "Trabajo no encontrado" });
            return Ok(trabajo);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            var trabajo = await _trabajoBussnies.GetById(id);
            if (trabajo == null) return NotFound(new { message = "Trabajo no encontrado" });

            await _trabajoBussnies.Delete(id);
            return NoContent();
        }
    }
}
