const API_BASE = import.meta.env.VITE_API_BASE as string;

type BackendEstado = 'PENDIENTE' | 'EN_PROGRESO' | 'RESUELTO';
type BackendTipo = 'RESIDUOS_SOLIDOS' | 'MALEZA' | 'BARRIDO';

export type BackendReporte = {
  id: number;
  descripcion: string;
  tipoProblema: BackendTipo;
  estado: BackendEstado;
  fechaCreacion: string;
};

type MessageResponse<T> = {
  mensaje?: string;
  objecto?: T; // <-- el backend usa "objecto"
};

function assertApiBase() {
  if (!API_BASE) throw new Error('Falta VITE_API_BASE en .env');
}

export async function listReportes(): Promise<BackendReporte[]> {
  assertApiBase();
  const res = await fetch(`${API_BASE}/reportes`);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Error API (${res.status}): ${text}`);
  }
  const data = (await res.json()) as MessageResponse<BackendReporte[]>;
  return data.objecto ?? [];
}

export async function createReporte(input: {
  descripcion: string;
  tipoProblema: BackendTipo;
  photos: File[];  // Asegúrate de enviar las fotos aquí
}) {
  assertApiBase();

  const formData = new FormData();
  formData.append('descripcion', input.descripcion);
  formData.append('tipoProblema', input.tipoProblema);
  
  // Adjuntar todas las fotos
  input.photos.forEach((photo) => {
    formData.append('photos', photo);
  });

  const res = await fetch(`${API_BASE}/reporte`, {
    method: 'POST',
    body: formData,  // Enviar como FormData
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Error API (${res.status}): ${text}`);
  }

  const data = (await res.json()) as MessageResponse<{
    idReporte: number;
    descripcion: string;
    tipoProblema: BackendTipo;
    estado: BackendEstado;
  }>;

  if (!data.objecto) throw new Error(data.mensaje || 'Respuesta sin datos');
  return data.objecto;
}
