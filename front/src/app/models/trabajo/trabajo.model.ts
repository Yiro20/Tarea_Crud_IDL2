export interface Trabajo {
  id: number;
  idPersona: number;
  empresa: string;
  cargo?: string | null;
  horaEntrada: string;
  horaSalida: string;
  estado: boolean;
}
