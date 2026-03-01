using DbModel.demoDb;
using DtoModel.Trabajo;

namespace Mvc.Repository.trabajo
{
    public static class TrabajoMapping
    {
        public static TrabajoDto ToDto(this Trabajo trabajo)
        {
            return new TrabajoDto
            {
                Id = trabajo.Id,
                IdPersona = trabajo.IdPersona,
                Empresa = trabajo.Empresa,
                Cargo = trabajo.Cargo,
                HoraEntrada = trabajo.HoraEntrada.ToString(@"hh\:mm"),
                HoraSalida = trabajo.HoraSalida.ToString(@"hh\:mm"),
                Estado = trabajo.Estado,
                UserCreate = trabajo.UserCreate,
                UserUpdate = trabajo.UserUpdate,
                DateCreated = trabajo.DateCreated,
                DateUpdate = trabajo.DateUpdate,
            };
        }

        public static Trabajo ToEntity(this TrabajoDto dto)
        {
            return new Trabajo
            {
                Id = dto.Id,
                IdPersona = dto.IdPersona,
                Empresa = dto.Empresa,
                Cargo = dto.Cargo,
                HoraEntrada = TimeSpan.Parse(dto.HoraEntrada),
                HoraSalida = TimeSpan.Parse(dto.HoraSalida),
                Estado = dto.Estado,
                UserCreate = dto.UserCreate,
                UserUpdate = dto.UserUpdate,
                DateCreated = dto.DateCreated,
                DateUpdate = dto.DateUpdate,
            };
        }
    }
}
