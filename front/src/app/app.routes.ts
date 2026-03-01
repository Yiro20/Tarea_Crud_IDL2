import { Routes } from '@angular/router';
import { MantenimientoPersonaListComponent } from './pages/mantenimiento/mantenimiento-persona-list/mantenimiento-persona-list.component';
import { MantenimientoTrabajoListComponent } from './pages/mantenimiento/mantenimiento-trabajo-list/mantenimiento-trabajo-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'persona', pathMatch: 'full' },
  { path: 'persona', component: MantenimientoPersonaListComponent },
  { path: 'trabajo', component: MantenimientoTrabajoListComponent },
  { path: '**', redirectTo: 'persona' },
];
