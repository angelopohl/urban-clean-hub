// src/integrations/mappers.ts
import type { BackendReporte } from './api';
import type { Report } from '@/types';

export function toBackendTipo(frontType: Report['type']) {
  switch (frontType) {
    case 'residuos_solidos': return 'RESIDUOS_SOLIDOS';
    case 'maleza':           return 'MALEZA';
    case 'barrido':          return 'BARRIDO';
    default:                 return 'RESIDUOS_SOLIDOS';
  }
}

export function toFrontType(
  backendTipo: 'RESIDUOS_SOLIDOS' | 'MALEZA' | 'BARRIDO'
): Report['type'] {
  switch (backendTipo) {
    case 'RESIDUOS_SOLIDOS': return 'residuos_solidos';
    case 'MALEZA':           return 'maleza';
    case 'BARRIDO':          return 'barrido';
  }
}

export function toFrontStatus(
  s: 'PENDIENTE' | 'EN_PROGRESO' | 'RESUELTO'
): Report['status'] {
  switch (s) {
    case 'PENDIENTE':    return 'pendiente';
    case 'EN_PROGRESO':  return 'en_proceso';
    case 'RESUELTO':     return 'resuelto';
  }
}

export function mapBackendReporteToFront(r: BackendReporte): Report {
  return {
    id: String(r.id),
    citizenId: 'api',
    citizenName: 'API',
    citizenEmail: '',
    type: toFrontType(r.tipoProblema),
    description: r.descripcion,
    location: { lat: 0, lng: 0, address: '' },
    photos: [],
    status: toFrontStatus(r.estado),
    createdAt: r.fechaCreacion,
    updatedAt: r.fechaCreacion,       // <-- agregado
    priority: 'media',
zone: 'general' as unknown as Report['zone'],
  };
}
