using DtoModel.Trabajo;

namespace Mvc.Bussnies.trabajo
{
    public interface ITrabajoBussnies
    {
        Task<List<TrabajoDto>> GetAll();
        Task<TrabajoDto?> GetById(int id);
        Task<TrabajoDto> Create(TrabajoDto request);
        Task<TrabajoDto?> Update(TrabajoDto request);
        Task Delete(int id);
    }
}
