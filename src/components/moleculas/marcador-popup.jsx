import { MapPin, Navigation } from 'lucide-react';

/**
 * Contenido del popup de un marcador en el mapa.
 */
export function MarcadorPopup({ marcador }) {
  const urlIndicaciones = `https://www.google.com/maps/dir/?api=1&destination=${marcador.lat},${marcador.lon}`;

  return (
    <div className="neu-raised rounded-2xl p-3.5 min-w-[210px]">
      <div className="flex items-start gap-2.5 mb-2">
        <div className="neu-circle p-1.5 shrink-0">
          <MapPin className="size-3 text-buap-cyan" />
        </div>
        <h3 className="font-semibold text-texto-primario text-sm leading-tight pt-0.5">
          {marcador.nombre}
        </h3>
      </div>

      <div className="space-y-1 mb-3 pl-9">
        <p className="text-xs text-texto-secundario">
          {marcador.categoria}
        </p>
        {marcador.ubicacion && (
          <p className="text-[11px] text-texto-muted">
            {marcador.ubicacion}
          </p>
        )}
      </div>

      <a
        href={urlIndicaciones}
        target="_blank"
        rel="noreferrer"
        className="neu-pill flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-buap-cyan hover:text-texto-primario transition-colors w-full"
      >
        <Navigation className="size-3" />
        Cómo llegar
      </a>
    </div>
  );
}
