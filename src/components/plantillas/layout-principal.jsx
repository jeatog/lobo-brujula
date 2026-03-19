import { useState } from 'react';
import { Map as MapIcon, Box } from 'lucide-react';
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
    <div className="flex h-screen w-screen overflow-hidden bg-buap-navy">
      <SidebarApp
        activos={activos}
        onToggle={onToggle}
        colapsado={sidebarColapsado}
        onColapsar={() => setSidebarColapsado(!sidebarColapsado)}
      />

      <main className="flex-1 flex flex-col min-w-0 p-4 gap-4">
        {/* Header con tabs y creditos */}
        <header className="flex items-center justify-between">
          <Tabs value={vista} onValueChange={setVista}>
            <TabsList className="sombra-neumorfica-suave bg-superficie-oscura border border-white/5">
              <TabsTrigger
                value="mapa"
                className="data-[state=active]:bg-buap-cyan data-[state=active]:text-buap-navy-dark text-texto-secundario gap-1.5 text-xs"
              >
                <MapIcon className="size-3.5" />
                Mapa
              </TabsTrigger>
              <TabsTrigger
                value="modelo"
                className="data-[state=active]:bg-buap-cyan data-[state=active]:text-buap-navy-dark text-texto-secundario gap-1.5 text-xs"
              >
                <Box className="size-3.5" />
                Modelo 3D
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <DialogoCreditos />
        </header>

        {/* Vista activa */}
        <div className="flex-1 min-h-0">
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
