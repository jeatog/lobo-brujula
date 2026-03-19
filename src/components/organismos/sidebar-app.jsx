import { useState } from 'react';
import { ChevronRight, MapPin, Building2, GraduationCap, FlaskConical, Users, Landmark, Menu, X } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { GrupoCheckbox } from '@/components/moleculas/grupo-checkbox';
import { EDIFICIOS, ACCESOS, EXTERIORES } from '@/data/marcadores';
import Logo from '@/assets/logo.png';

/**
 * Seccion colapsable del sidebar con icono y titulo.
 */
function SeccionColapsable({ titulo, icono: Icono, children, abiertaPorDefecto = false }) {
  const [abierta, setAbierta] = useState(abiertaPorDefecto);

  return (
    <Collapsible open={abierta} onOpenChange={setAbierta}>
      <CollapsibleTrigger className="flex items-center justify-between w-full px-4 py-2.5 text-sm font-medium text-texto-primario hover:bg-superficie-clara/50 transition-colors rounded-lg mx-1">
        <div className="flex items-center gap-2">
          <Icono className="size-4 text-buap-cyan" />
          <span>{titulo}</span>
        </div>
        <ChevronRight className={`size-4 text-texto-muted transition-transform duration-200 ${abierta ? 'rotate-90' : ''}`} />
      </CollapsibleTrigger>
      <CollapsibleContent className="pl-2">
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}

/**
 * Sub-seccion por edificio dentro de una categoria.
 */
function SubSeccionEdificio({ edificio, items, activos, onToggle }) {
  const [abierta, setAbierta] = useState(false);

  if (!items || items.length === 0) return null;

  return (
    <Collapsible open={abierta} onOpenChange={setAbierta}>
      <CollapsibleTrigger className="flex items-center justify-between w-full px-4 py-1.5 text-xs font-medium text-texto-secundario hover:text-texto-primario transition-colors">
        <span>{edificio.nombre}</span>
        <ChevronRight className={`size-3 text-texto-muted transition-transform duration-200 ${abierta ? 'rotate-90' : ''}`} />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <GrupoCheckbox items={items} activos={activos} onToggle={onToggle} />
      </CollapsibleContent>
    </Collapsible>
  );
}

/**
 * Sidebar principal de la aplicacion.
 * Contiene todas las categorias de marcadores organizadas por edificio.
 */
export function SidebarApp({ activos, onToggle, colapsado, onColapsar }) {
  // Construir items de edificios para la seccion "Edificios"
  const itemsEdificios = EDIFICIOS.map(e => ({ id: e.id, nombre: e.nombre }));

  return (
    <>
      {/* Boton hamburguesa para abrir sidebar en movil */}
      {colapsado && (
        <Button
          variant="ghost"
          size="icon"
          onClick={onColapsar}
          className="fixed top-3 left-3 z-50 text-texto-primario hover:bg-superficie-clara/50 sombra-neumorfica-suave rounded-xl"
        >
          <Menu className="size-5" />
        </Button>
      )}

      {/* Overlay movil */}
      {!colapsado && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={onColapsar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full z-50 w-72
          bg-superficie-oscura sombra-neumorfica
          transition-transform duration-300 ease-in-out
          ${colapsado ? '-translate-x-full' : 'translate-x-0'}
          lg:relative lg:translate-x-0
          ${colapsado ? 'lg:-translate-x-full' : ''}
        `}
      >
        <ScrollArea className="h-full">
          {/* Header del sidebar */}
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <img src={Logo} alt="Lobo Brújula" className="size-10 rounded-lg" />
              <div>
                <h1 className="text-sm font-bold text-texto-primario font-display">
                  Lobo Brújula
                </h1>
                <p className="text-[10px] text-texto-muted">FCC BUAP</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onColapsar}
              className="text-texto-muted hover:text-texto-primario hover:bg-superficie-clara/30"
            >
              <X className="size-4" />
            </Button>
          </div>

          <Separator className="bg-white/5" />

          {/* Secciones de marcadores */}
          <div className="py-2 space-y-1">
            <SeccionColapsable titulo="Accesos" icono={MapPin}>
              <GrupoCheckbox items={ACCESOS} activos={activos} onToggle={onToggle} />
            </SeccionColapsable>

            <SeccionColapsable titulo="Edificios" icono={Building2}>
              <GrupoCheckbox items={itemsEdificios} activos={activos} onToggle={onToggle} />
            </SeccionColapsable>

            <SeccionColapsable titulo="Salones" icono={GraduationCap}>
              {EDIFICIOS.map(edificio => (
                <SubSeccionEdificio
                  key={`sal-${edificio.id}`}
                  edificio={edificio}
                  items={edificio.salones}
                  activos={activos}
                  onToggle={onToggle}
                />
              ))}
            </SeccionColapsable>

            <SeccionColapsable titulo="Laboratorios" icono={FlaskConical}>
              {EDIFICIOS.map(edificio => (
                <SubSeccionEdificio
                  key={`lab-${edificio.id}`}
                  edificio={edificio}
                  items={edificio.laboratorios}
                  activos={activos}
                  onToggle={onToggle}
                />
              ))}
            </SeccionColapsable>

            <SeccionColapsable titulo="Cubículos" icono={Users}>
              {EDIFICIOS.map(edificio => (
                <SubSeccionEdificio
                  key={`cubo-${edificio.id}`}
                  edificio={edificio}
                  items={edificio.cubiculos}
                  activos={activos}
                  onToggle={onToggle}
                />
              ))}
            </SeccionColapsable>

            <SeccionColapsable titulo="Puntos de interés" icono={Landmark}>
              {EDIFICIOS.map(edificio => (
                <SubSeccionEdificio
                  key={`poi-${edificio.id}`}
                  edificio={edificio}
                  items={edificio.puntosInteres}
                  activos={activos}
                  onToggle={onToggle}
                />
              ))}
              <Separator className="bg-white/5 my-1" />
              <p className="px-4 py-1 text-xs text-texto-muted">Exteriores</p>
              <GrupoCheckbox items={EXTERIORES} activos={activos} onToggle={onToggle} />
            </SeccionColapsable>
          </div>
        </ScrollArea>
      </aside>
    </>
  );
}
