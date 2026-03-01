using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace DbModel.demoDb;

[Table("trabajo")]
[Index("IdPersona", Name = "idx_trabajo_persona")]
public partial class Trabajo
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("id_persona")]
    public int IdPersona { get; set; }

    [Column("empresa")]
    [StringLength(150)]
    public string Empresa { get; set; } = null!;

    [Column("cargo")]
    [StringLength(120)]
    public string? Cargo { get; set; }

    [Column("hora_entrada", TypeName = "time")]
    public TimeSpan HoraEntrada { get; set; }

    [Column("hora_salida", TypeName = "time")]
    public TimeSpan HoraSalida { get; set; }

    [Column("estado")]
    public bool Estado { get; set; }

    [Column("user_create")]
    public int UserCreate { get; set; }

    [Column("user_update")]
    public int? UserUpdate { get; set; }

    [Column("date_created", TypeName = "timestamp")]
    public DateTime? DateCreated { get; set; }

    [Column("date_update", TypeName = "timestamp")]
    public DateTime? DateUpdate { get; set; }

    [ForeignKey("IdPersona")]
    public virtual Persona Persona { get; set; } = null!;
}
