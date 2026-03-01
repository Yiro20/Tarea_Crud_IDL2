using DbModel.demoDb;
using DtoModel.Trabajo;
using Microsoft.EntityFrameworkCore;

namespace Mvc.Repository.trabajo
{
    public class TrabajoRepository : ITrabajoRepository
    {
        private readonly _demoContext _db;

        public TrabajoRepository(_demoContext db)
        {
            _db = db;
        }

        public async Task<List<TrabajoDto>> GetAll()
        {
            var data = await _db.Trabajo.AsNoTracking().ToListAsync();
            return data.Select(t => t.ToDto()).ToList();
        }

        public async Task<TrabajoDto?> GetById(int id)
        {
            var trabajo = await _db.Trabajo.AsNoTracking().FirstOrDefaultAsync(x => x.Id == id);
            return trabajo == null ? null : trabajo.ToDto();
        }

        public async Task<TrabajoDto> Create(TrabajoDto request)
        {
            if (request.UserCreate <= 0) request.UserCreate = 1;

            var entity = request.ToEntity();
            await _db.Trabajo.AddAsync(entity);
            await _db.SaveChangesAsync();
            return entity.ToDto();
        }

        public async Task<TrabajoDto?> Update(TrabajoDto request)
        {
            var entity = await _db.Trabajo.FindAsync(request.Id);
            if (entity == null) return null;

            entity.IdPersona = request.IdPersona;
            entity.Empresa = request.Empresa;
            entity.Cargo = request.Cargo;
            entity.HoraEntrada = TimeSpan.Parse(request.HoraEntrada);
            entity.HoraSalida = TimeSpan.Parse(request.HoraSalida);
            entity.Estado = request.Estado;
            entity.UserUpdate = request.UserUpdate;
            entity.DateUpdate = request.DateUpdate;

            await _db.SaveChangesAsync();
            return entity.ToDto();
        }

        public async Task Delete(int id)
        {
            await _db.Trabajo.Where(x => x.Id == id).ExecuteDeleteAsync();
        }
    }
}
