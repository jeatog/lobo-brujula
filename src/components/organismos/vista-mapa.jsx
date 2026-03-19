import { Map, MapMarker, MarkerContent, MarkerPopup, MapControls } from '@/components/ui/map';
import { MarcadorPopup } from '@/components/moleculas/marcador-popup';

/**
 * Vista del mapa 2D con MapLibre GL.
 * Renderiza los marcadores activos del campus FCC BUAP.
 */
export function VistaMapa({ marcadoresActivos }) {
  return (
    <div className="w-full h-full rounded-2xl overflow-hidden sombra-neumorfica">
      <Map
        center={[-98.2048, 19.0050]}
        zoom={17}
        theme="dark"
      >
        <MapControls />
        {marcadoresActivos.map((marcador) => (
          <MapMarker
            key={marcador.id}
            longitude={marcador.lon}
            latitude={marcador.lat}
          >
            <MarkerContent>
              <div className={`
                size-4 rounded-full border-2 border-white shadow-lg
                transition-transform hover:scale-125
                ${marcador.tipo === 'edificio' ? 'bg-buap-orange' :
                  marcador.tipo === 'acceso' || marcador.tipo === 'exterior' ? 'bg-buap-cyan' :
                  'bg-buap-cyan-light'}
              `} />
            </MarkerContent>
            <MarkerPopup className="z-50">
              <MarcadorPopup marcador={marcador} />
            </MarkerPopup>
          </MapMarker>
        ))}
      </Map>
    </div>
  );
}
