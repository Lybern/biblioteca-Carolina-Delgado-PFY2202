import { useCallback, useEffect, useState } from 'react';

// ---------------------------------------------------------------------------
// Hook reutilizable para consultas REST de solo lectura con AbortController.
// Centraliza la máquina de estados (carga, datos, error, código HTTP y
// reintento controlado) usada en Inicio y CatalogoLibros.
// ---------------------------------------------------------------------------

export function useConsultaRest(
  ejecutarConsulta,
  { clave = 'default', datosIniciales = null } = {}
) {
  const [intento, setIntento] = useState(0);
  const claveSolicitud = `${clave}|${intento}`;

  const [estadoSolicitud, setEstadoSolicitud] = useState({
    claveResuelta: '',
    datos: datosIniciales,
    error: '',
    codigoError: null,
  });

  useEffect(() => {
    const controlador = new AbortController();

    ejecutarConsulta(controlador.signal)
      .then((datos) => {
        setEstadoSolicitud({
          claveResuelta: claveSolicitud,
          datos,
          error: '',
          codigoError: null,
        });
      })
      .catch((err) => {
        if (err?.name === 'AbortError') {
          return;
        }
        setEstadoSolicitud((prev) => ({
          ...prev,
          claveResuelta: claveSolicitud,
          error: err.message,
          codigoError: err.status || 500,
        }));
      });

    return () => {
      controlador.abort();
    };
  }, [ejecutarConsulta, claveSolicitud]);

  const cargando = estadoSolicitud.claveResuelta !== claveSolicitud;

  const recargar = useCallback(() => {
    setIntento((prev) => prev + 1);
  }, []);

  return {
    datos: estadoSolicitud.datos,
    cargando,
    error: cargando ? '' : estadoSolicitud.error,
    codigoError: cargando ? null : estadoSolicitud.codigoError,
    recargar,
  };
}
