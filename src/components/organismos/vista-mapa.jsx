import { Map, MapMarker, MarkerContent, MarkerPopup, MapControls } from '@/components/ui/map';
import { MarcadorPopup } from '@/components/moleculas/marcador-popup';

/**
 * Vista del mapa 2D con MapLibre GL.
 */
export function VistaMapa({ marcadoresActivos }) {
  return (
    <div className="w-full h-full neu-contenedor">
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
                neu-circle p-0
                size-5 flex items-center justify-center
                transition-transform hover:scale-125
                ${marcador.tipo === 'edificio'
                  ? '!bg-gradient-to-br !from-buap-orange !to-buap-orange-light !border-buap-orange/30'
                  : '!bg-gradient-to-br !from-buap-cyan !to-buap-cyan-light !border-buap-cyan/30'}
              `}>
                <div className="size-2 rounded-full bg-white/80" />
              </div>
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
