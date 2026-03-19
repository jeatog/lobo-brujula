import { MapPin, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Contenido del popup de un marcador en el mapa.
 * Muestra nombre, categoria, ubicacion y enlace a Google Maps.
 */
export function MarcadorPopup({ marcador }) {
  const urlIndicaciones = `https://www.google.com/maps/dir/?api=1&destination=${marcador.lat},${marcador.lon}`;

  return (
    <div className="sombra-neumorfica-suave rounded-xl bg-buap-navy-light p-3 min-w-[200px]">
      <div className="flex items-start gap-2 mb-2">
        <MapPin className="size-4 text-buap-cyan shrink-0 mt-0.5" />
        <h3 className="font-semibold text-texto-primario text-sm leading-tight">
          {marcador.nombre}
        </h3>
      </div>

      <div className="space-y-1 mb-3">
        <p className="text-xs text-texto-secundario">
          {marcador.categoria}
        </p>
        {marcador.ubicacion && (
          <p className="text-xs text-texto-muted">
            {marcador.ubicacion}
          </p>
        )}
      </div>

      <a href={urlIndicaciones} target="_blank" rel="noreferrer">
        <Button
          size="sm"
          variant="outline"
          className="w-full text-xs border-buap-cyan/30 text-buap-cyan hover:bg-buap-cyan/10"
        >
          <Navigation className="size-3 mr-1.5" />
          Cómo llegar
        </Button>
      </a>
    </div>
  );
}
