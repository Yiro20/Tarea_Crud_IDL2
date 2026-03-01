namespace DtoModel.Trabajo
{
    public class TrabajoDto
    {
        public int Id { get; set; }
        public int IdPersona { get; set; }
        public string Empresa { get; set; } = string.Empty;
        public string? Cargo { get; set; }
        public string HoraEntrada { get; set; } = "08:00";
        public string HoraSalida { get; set; } = "17:00";
        public bool Estado { get; set; } = true;
        public int UserCreate { get; set; }
        public int? UserUpdate { get; set; }
        public DateTime? DateCreated { get; set; }
        public DateTime? DateUpdate { get; set; }
    }
}
