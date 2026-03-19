import { useCallback, useMemo, useReducer } from 'react';
import { EDIFICIOS, ACCESOS, EXTERIORES, TOTAL_INDICES_MODELO } from '@/data/marcadores';
import datosEdificios from '@/data/edificios.json';

/**
 * Acciones del reducer de marcadores.
 */
const ACCIONES = {
  TOGGLE: 'TOGGLE',
  MOSTRAR_CATEGORIA: 'MOSTRAR_CATEGORIA',
  OCULTAR_TODO: 'OCULTAR_TODO',
};

function reducerMarcadores(estado, accion) {
  switch (accion.type) {
    case ACCIONES.TOGGLE: {
      const nuevo = new Set(estado);
      if (nuevo.has(accion.id)) {
        nuevo.delete(accion.id);
      } else {
        nuevo.add(accion.id);
      }
      return nuevo;
    }
    case ACCIONES.MOSTRAR_CATEGORIA: {
      const nuevo = new Set(estado);
      accion.ids.forEach(id => nuevo.add(id));
      return nuevo;
    }
    case ACCIONES.OCULTAR_TODO:
      return new Set();
    default:
      return estado;
  }
}

/**
 * Construye un indice plano de todos los marcadores para busqueda rapida por id.
 */
function construirIndiceMarcadores() {
  const indice = new Map();

  ACCESOS.forEach(acceso => {
    indice.set(acceso.id, { ...acceso, tipo: 'acceso' });
  });

  EXTERIORES.forEach(exterior => {
    indice.set(exterior.id, { ...exterior, tipo: 'exterior' });
  });

  EDIFICIOS.forEach(edificio => {
    const coords = datosEdificios[edificio.indiceEdificio];
    const lat = coords?.lat;
    const lon = coords?.lon;

    indice.set(edificio.id, {
      id: edificio.id,
      nombre: edificio.nombre,
      categoria: 'Edificio',
      ubicacion: edificio.nombre,
      lat,
      lon,
      tipo: 'edificio',
    });

    const agregarItems = (items, tipo, categoriaDefault) => {
      items.forEach(item => {
        indice.set(item.id, {
          ...item,
          categoria: categoriaDefault,
          lat,
          lon,
          tipo,
          edificioId: edificio.id,
        });
      });
    };

    agregarItems(edificio.salones, 'salon', 'Salón de Clases');
    agregarItems(edificio.cubiculos, 'cubiculo', 'Cubículo');
    agregarItems(edificio.laboratorios, 'laboratorio', 'Laboratorio');
    agregarItems(edificio.puntosInteres, 'puntoInteres', 'Punto de Interés');
  });

  return indice;
}

/**
 * Hook centralizado para el manejo de marcadores del campus.
 * Reemplaza ~150 useState individuales con un solo Set + reducer.
 */
export function useMarcadores() {
  const [activos, dispatch] = useReducer(reducerMarcadores, new Set());
  const indiceMarcadores = useMemo(() => construirIndiceMarcadores(), []);

  const toggleMarcador = useCallback((id) => {
    dispatch({ type: ACCIONES.TOGGLE, id });
  }, []);

  const mostrarCategoria = useCallback((ids) => {
    dispatch({ type: ACCIONES.MOSTRAR_CATEGORIA, ids });
  }, []);

  const ocultarTodo = useCallback(() => {
    dispatch({ type: ACCIONES.OCULTAR_TODO });
  }, []);

  /** Genera el arreglo idslist para el modelo 3D basado en los marcadores activos */
  const listaIdsModelo = useMemo(() => {
    const lista = new Array(TOTAL_INDICES_MODELO).fill(false);
    activos.forEach(id => {
      const marcador = indiceMarcadores.get(id);
      if (marcador?.indiceModelo != null) {
        lista[marcador.indiceModelo] = true;
      }
    });
    return lista;
  }, [activos, indiceMarcadores]);

  /** Marcadores activos con sus datos completos para renderizar en el mapa */
  const marcadoresActivos = useMemo(() => {
    const resultado = [];
    activos.forEach(id => {
      const marcador = indiceMarcadores.get(id);
      if (marcador) {
        resultado.push(marcador);
      }
    });
    return resultado;
  }, [activos, indiceMarcadores]);

  return {
    activos,
    marcadoresActivos,
    listaIdsModelo,
    toggleMarcador,
    mostrarCategoria,
    ocultarTodo,
    indiceMarcadores,
  };
}
