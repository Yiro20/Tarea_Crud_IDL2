import { ChangeDetectionStrategy, Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Trabajo } from '../../../models/trabajo/trabajo.model';
import { TrabajoService } from '../../../services/trabajo/trabajo.service';
import { PersonaService } from '../../../services/persona/persona.service';
import { PersonaDto } from '../../../models/persona/PersonaDto.model';

@Component({
  selector: 'app-mantenimiento-trabajo-editar',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './mantenimiento-trabajo-editar.component.html',
  styleUrls: ['./mantenimiento-trabajo-editar.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MantenimientoTrabajoEditarComponent {
  trabajo = input<Trabajo | null>(null);
  modo = input<'crear' | 'editar'>('crear');

  cancelado = output<void>();
  guardado = output<void>();

  private readonly trabajoService = inject(TrabajoService);
  private readonly personaService = inject(PersonaService);
  private readonly fb = inject(FormBuilder);

  personas: PersonaDto[] = [];
  cargando = false;

  readonly form = this.fb.group({
    idPersona: [0, [Validators.required, Validators.min(1)]],
    empresa: ['', [Validators.required]],
    cargo: [''],
    horaEntrada: ['08:00', [Validators.required]],
    horaSalida: ['17:00', [Validators.required]],
    estado: [true],
  });

  constructor() {
    this.personaService.getAll().subscribe({
      next: (data) => {
        this.personas = data;
        if (!this.trabajo() && this.personas.length > 0) {
          this.form.patchValue({ idPersona: this.personas[0].id });
        }
      },
      error: (error) => console.error('Error al cargar personas', error),
    });

    effect(() => {
      const t = this.trabajo();
      this.form.reset({
        idPersona: t?.idPersona ?? this.personas[0]?.id ?? 0,
        empresa: t?.empresa ?? '',
        cargo: t?.cargo ?? '',
        horaEntrada: t?.horaEntrada ?? '08:00',
        horaSalida: t?.horaSalida ?? '17:00',
        estado: t?.estado ?? true,
      });
    });
  }

  onCancelar() {
    this.cancelado.emit();
  }

  onGuardar() {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.cargando) return;

    const valores = this.form.getRawValue();
    if ((valores.horaSalida ?? '') <= (valores.horaEntrada ?? '')) {
      this.form.controls.horaSalida.setErrors({ invalidRange: true });
      return;
    }

    this.cargando = true;
    const actual = this.trabajo();

    const payload: Trabajo = {
      id: actual?.id ?? 0,
      idPersona: valores.idPersona ?? 0,
      empresa: valores.empresa ?? '',
      cargo: valores.cargo,
      horaEntrada: valores.horaEntrada ?? '08:00',
      horaSalida: valores.horaSalida ?? '17:00',
      estado: valores.estado ?? true,
    };

    const request$ = this.modo() === 'editar' && payload.id > 0
      ? this.trabajoService.update(payload)
      : this.trabajoService.create(payload);

    request$.subscribe({
      next: () => this.guardado.emit(),
      error: (e) => {
        console.error('Error al guardar trabajo', e);
        this.cargando = false;
      },
      complete: () => (this.cargando = false),
    });
  }

  nombrePersona(idPersona: number): string {
    const persona = this.personas.find((item) => item.id === idPersona);
    if (!persona) return `Persona #${idPersona}`;
    return `${persona.nombres ?? ''} ${persona.apellidoPaterno ?? ''}`.trim();
  }
}
