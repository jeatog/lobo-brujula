import { useState } from 'react';
import { Map as MapIcon, Box, Compass } from 'lucide-react';
import { SidebarApp } from '@/components/organismos/sidebar-app';
import { VistaMapa } from '@/components/organismos/vista-mapa';
import { VistaModelo } from '@/components/organismos/vista-modelo';
import { DialogoCreditos } from '@/components/organismos/dialogo-creditos';

/**
 * Layout principal de la aplicacion.
 */
export function LayoutPrincipal({ activos, marcadoresActivos, listaIdsModelo, onToggle }) {
  const [vista, setVista] = useState('mapa');
  const [sidebarColapsado, setSidebarColapsado] = useState(false);

  return (
    <div className="h-screen w-screen overflow-hidden bg-buap-navy">
      <SidebarApp
        activos={activos}
        onToggle={onToggle}
        colapsado={sidebarColapsado}
        onColapsar={() => setSidebarColapsado(!sidebarColapsado)}
      />

      <main
        className={`
          h-full flex flex-col
          transition-[margin] duration-300 ease-in-out
          ${sidebarColapsado ? 'ml-0' : 'ml-0 lg:ml-72'}
        `}
      >
        {/* Header */}
        <header className="flex items-center justify-between px-5 py-3 shrink-0">
          <div className="flex items-center gap-4">
            {sidebarColapsado && (
              <div className="hidden lg:flex items-center gap-2 mr-2">
                <div className="neu-circle p-1.5">
                  <Compass className="size-4 text-buap-cyan" />
                </div>
                <span className="text-sm font-display font-bold text-texto-primario">Lobo Brújula</span>
              </div>
            )}

            {/* Tabs pill neumorficas */}
            <div className="neu-pill-inset flex p-1 gap-1">
              <button
                onClick={() => setVista('mapa')}
                className={`
                  flex items-center gap-1.5 px-5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer
                  ${vista === 'mapa' ? 'neu-pill-active' : 'text-texto-secundario hover:text-texto-primario rounded-full'}
                `}
              >
                <MapIcon className="size-3.5" />
                Mapa
              </button>
              <button
                onClick={() => setVista('modelo')}
                className={`
                  flex items-center gap-1.5 px-5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer
                  ${vista === 'modelo' ? 'neu-pill-active' : 'text-texto-secundario hover:text-texto-primario rounded-full'}
                `}
              >
                <Box className="size-3.5" />
                Modelo 3D
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {marcadoresActivos.length > 0 && (
              <span className="neu-pill-inset text-[10px] text-texto-muted px-3 py-1.5 font-medium">
                {marcadoresActivos.length} marcador{marcadoresActivos.length !== 1 ? 'es' : ''}
              </span>
            )}
            <DialogoCreditos />
          </div>
        </header>

        {/* Vista activa */}
        <div className="flex-1 min-h-0 px-4 pb-4">
          {vista === 'mapa' ? (
            <VistaMapa marcadoresActivos={marcadoresActivos} />
          ) : (
            <VistaModelo listaIdsModelo={listaIdsModelo} />
          )}
        </div>
      </main>
    </div>
  );
}
