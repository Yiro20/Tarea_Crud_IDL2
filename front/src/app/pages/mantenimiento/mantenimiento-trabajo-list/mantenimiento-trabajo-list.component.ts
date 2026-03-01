import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Trabajo } from '../../../models/trabajo/trabajo.model';
import { TrabajoService } from '../../../services/trabajo/trabajo.service';
import { PersonaService } from '../../../services/persona/persona.service';
import { PersonaDto } from '../../../models/persona/PersonaDto.model';
import { MantenimientoTrabajoEditarComponent } from '../mantenimiento-trabajo-editar/mantenimiento-trabajo-editar.component';

@Component({
  selector: 'app-mantenimiento-trabajo-list',
  standalone: true,
  imports: [MantenimientoTrabajoEditarComponent, RouterModule, FormsModule],
  templateUrl: './mantenimiento-trabajo-list.component.html',
  styleUrls: ['./mantenimiento-trabajo-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MantenimientoTrabajoListComponent implements OnInit {
  private readonly trabajoService = inject(TrabajoService);
  private readonly personaService = inject(PersonaService);

  trabajos = signal<Trabajo[]>([]);
  personas: PersonaDto[] = [];
  filtroPersona = '';
  filtroEmpresa = '';
  busquedaRealizada = false;

  mostrarModal = false;
  modoEdicion: 'crear' | 'editar' = 'crear';
  trabajoSeleccionado: Trabajo | null = null;

  ngOnInit(): void {
    this.personaService.getAll().subscribe({
      next: (data) => (this.personas = data),
      error: (err) => console.log('error personas', err),
    });
  }

  buscarTrabajos() {
    const persona = this.filtroPersona.trim().toLowerCase();
    const empresa = this.filtroEmpresa.trim().toLowerCase();

    this.trabajoService.getAll().subscribe({
      next: (data) => {
        const filtrados = data.filter((trabajo) => {
          const nombre = this.obtenerNombrePersona(trabajo.idPersona).toLowerCase();
          const matchPersona = !persona || nombre.includes(persona);
          const matchEmpresa = !empresa || trabajo.empresa.toLowerCase().includes(empresa);
          return matchPersona && matchEmpresa;
        });

        this.trabajos.set(filtrados);
        this.busquedaRealizada = true;
      },
      error: (err) => console.log('error trabajos', err),
    });
  }

  limpiarBusqueda() {
    this.filtroPersona = '';
    this.filtroEmpresa = '';
    this.trabajos.set([]);
    this.busquedaRealizada = false;
  }

  abrirAgregar() {
    this.modoEdicion = 'crear';
    this.trabajoSeleccionado = null;
    this.mostrarModal = true;
  }

  abrirEditar(trabajo: Trabajo) {
    this.modoEdicion = 'editar';
    this.trabajoSeleccionado = { ...trabajo };
    this.mostrarModal = true;
  }

  cerrarModal() {
    this.mostrarModal = false;
    this.trabajoSeleccionado = null;
  }

  onGuardado() {
    this.cerrarModal();
    if (this.busquedaRealizada) {
      this.buscarTrabajos();
    }
  }

  eliminarTrabajo(trabajo: Trabajo) {
    const ok = window.confirm(`Esta seguro de eliminar el trabajo de ${this.obtenerNombrePersona(trabajo.idPersona)}?`);
    if (!ok) return;

    this.trabajoService.delete(trabajo.id).subscribe({
      next: () => {
        if (this.busquedaRealizada) {
          this.buscarTrabajos();
        }
      },
      error: (err) => console.log('error eliminar trabajo', err),
    });
  }

  obtenerNombrePersona(idPersona: number): string {
    const persona = this.personas.find((item) => item.id === idPersona);
    if (!persona) return `Persona #${idPersona}`;
    return `${persona.nombres ?? ''} ${persona.apellidoPaterno ?? ''}`.trim();
  }
}
