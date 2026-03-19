import { useState } from 'react';
import { Map as MapIcon, Box, Compass } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SidebarApp } from '@/components/organismos/sidebar-app';
import { VistaMapa } from '@/components/organismos/vista-mapa';
import { VistaModelo } from '@/components/organismos/vista-modelo';
import { DialogoCreditos } from '@/components/organismos/dialogo-creditos';

/**
 * Layout principal de la aplicacion.
 * Compone el sidebar, la vista activa (mapa o modelo 3D), y el header.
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

      {/* Contenido principal con margen izquierdo cuando sidebar esta abierto */}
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
            {/* Titulo visible solo cuando sidebar esta cerrado */}
            {sidebarColapsado && (
              <div className="hidden lg:flex items-center gap-2 mr-2">
                <Compass className="size-5 text-buap-cyan" />
                <span className="text-sm font-display font-bold text-texto-primario">Lobo Brújula</span>
              </div>
            )}

            <Tabs value={vista} onValueChange={setVista}>
              <TabsList className="sombra-neumorfica-suave bg-superficie-oscura/80 border border-white/5 h-9">
                <TabsTrigger
                  value="mapa"
                  className="data-[state=active]:bg-buap-cyan data-[state=active]:text-buap-navy-dark data-[state=active]:shadow-md text-texto-secundario gap-1.5 text-xs px-4 cursor-pointer"
                >
                  <MapIcon className="size-3.5" />
                  Mapa
                </TabsTrigger>
                <TabsTrigger
                  value="modelo"
                  className="data-[state=active]:bg-buap-cyan data-[state=active]:text-buap-navy-dark data-[state=active]:shadow-md text-texto-secundario gap-1.5 text-xs px-4 cursor-pointer"
                >
                  <Box className="size-3.5" />
                  Modelo 3D
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="flex items-center gap-2">
            {marcadoresActivos.length > 0 && (
              <span className="text-[10px] text-texto-muted bg-superficie-oscura/60 px-2 py-1 rounded-md">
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
