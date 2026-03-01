using DtoModel.Trabajo;
using Mvc.Repository.trabajo;

namespace Mvc.Bussnies.trabajo
{
    public class TrabajoBussnies : ITrabajoBussnies
    {
        private readonly ITrabajoRepository _repo;

        public TrabajoBussnies(ITrabajoRepository repo)
        {
            _repo = repo;
        }

        public Task<List<TrabajoDto>> GetAll() => _repo.GetAll();
        public Task<TrabajoDto?> GetById(int id) => _repo.GetById(id);
        public Task<TrabajoDto> Create(TrabajoDto request) => _repo.Create(request);
        public Task<TrabajoDto?> Update(TrabajoDto request) => _repo.Update(request);
        public Task Delete(int id) => _repo.Delete(id);
    }
}
