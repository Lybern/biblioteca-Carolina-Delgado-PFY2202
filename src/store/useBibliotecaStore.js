import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import {
  CLAVE_STORAGE_BIBLIOTECA,
  MAX_CONSULTA_RAPIDA,
  OPCION_TODOS,
} from '../constants/biblioteca';

// ---------------------------------------------------------------------------
// Estado global de "Lecturas para Todos" implementado con Zustand + persist.
// Comparte filtros de catálogo, filtros de usuarios/préstamos y lista local
// de consulta rápida entre todas las vistas y organismos (Encabezado,
// BarraLateral, Inicio, Catálogo, Detalles y Usuarios), persistiendo de forma
// eficiente en localStorage sin realizar mutaciones sobre el backend.
// ---------------------------------------------------------------------------

export const ESTADO_INICIAL_BIBLIOTECA = Object.freeze({
  generoSeleccionado: OPCION_TODOS,
  busquedaLibros: '',
  soloDisponibles: false,
  ordenLibros: 'titulo',
  busquedaUsuarios: '',
  filtroEstadoPrestamo: OPCION_TODOS,
  librosConsultaRapida: [],
});

export const useBibliotecaStore = create(
  persist(
    (set, get) => ({
      ...ESTADO_INICIAL_BIBLIOTECA,

      setGeneroSeleccionado: (genero) => {
        const valorNormalizado = genero || OPCION_TODOS;
        if (get().generoSeleccionado === valorNormalizado) {
          return;
        }
        set({ generoSeleccionado: valorNormalizado });
      },

      setBusquedaLibros: (termino) =>
        set({ busquedaLibros: typeof termino === 'string' ? termino : '' }),

      setSoloDisponibles: (soloDisponibles) =>
        set({ soloDisponibles: Boolean(soloDisponibles) }),

      setOrdenLibros: (ordenLibros) =>
        set({ ordenLibros: ordenLibros || 'titulo' }),

      limpiarFiltrosLibros: () =>
        set({
          generoSeleccionado: OPCION_TODOS,
          busquedaLibros: '',
          soloDisponibles: false,
          ordenLibros: 'titulo',
        }),

      setBusquedaUsuarios: (termino) =>
        set({ busquedaUsuarios: typeof termino === 'string' ? termino : '' }),

      setFiltroEstadoPrestamo: (estado) =>
        set({ filtroEstadoPrestamo: estado || OPCION_TODOS }),

      limpiarFiltrosUsuarios: () =>
        set({
          busquedaUsuarios: '',
          filtroEstadoPrestamo: OPCION_TODOS,
        }),

      alternarConsultaRapida: (libro) => {
        if (!libro?.id) {
          return false;
        }

        const actuales = get().librosConsultaRapida;
        const yaExiste = actuales.some((item) => item.id === libro.id);

        if (yaExiste) {
          set({
            librosConsultaRapida: actuales.filter(
              (item) => item.id !== libro.id
            ),
          });
          return false;
        }

        const entrada = {
          id: libro.id,
          titulo: libro.titulo,
          autor: libro.autor,
          genero: libro.genero,
        };

        set({
          librosConsultaRapida: [entrada, ...actuales].slice(
            0,
            MAX_CONSULTA_RAPIDA
          ),
        });
        return true;
      },

      limpiarConsultaRapida: () => set({ librosConsultaRapida: [] }),

      reiniciarPreferencias: () => set({ ...ESTADO_INICIAL_BIBLIOTECA }),
    }),
    {
      name: CLAVE_STORAGE_BIBLIOTECA,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        generoSeleccionado: state.generoSeleccionado,
        busquedaLibros: state.busquedaLibros,
        soloDisponibles: state.soloDisponibles,
        ordenLibros: state.ordenLibros,
        busquedaUsuarios: state.busquedaUsuarios,
        filtroEstadoPrestamo: state.filtroEstadoPrestamo,
        librosConsultaRapida: state.librosConsultaRapida,
      }),
    }
  )
);

// ---------------------------------------------------------------------------
// Selectores puros reutilizables (evitan cálculos duplicados en componentes)
// ---------------------------------------------------------------------------

export function selectCantidadFiltrosLibrosActivos(state) {
  let total = 0;
  if (state.generoSeleccionado !== OPCION_TODOS) total += 1;
  if (state.busquedaLibros.trim() !== '') total += 1;
  if (state.soloDisponibles) total += 1;
  if (state.ordenLibros !== 'titulo') total += 1;
  return total;
}

export function selectCantidadFiltrosUsuariosActivos(state) {
  let total = 0;
  if (state.busquedaUsuarios.trim() !== '') total += 1;
  if (state.filtroEstadoPrestamo !== OPCION_TODOS) total += 1;
  return total;
}
