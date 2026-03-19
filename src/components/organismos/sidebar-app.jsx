import { useState } from 'react';
import { ChevronRight, MapPin, Building2, GraduationCap, FlaskConical, Users, Landmark, Menu, PanelLeftClose } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { GrupoCheckbox } from '@/components/moleculas/grupo-checkbox';
import { EDIFICIOS, ACCESOS, EXTERIORES } from '@/data/marcadores';
import Logo from '@/assets/logo.png';

function SeccionColapsable({ titulo, icono: Icono, children }) {
  const [abierta, setAbierta] = useState(false);

  return (
    <Collapsible open={abierta} onOpenChange={setAbierta}>
      <CollapsibleTrigger className={`
        flex items-center justify-between w-full px-4 py-2.5 text-sm font-medium transition-all duration-200 rounded-xl mx-1 cursor-pointer
        ${abierta
          ? 'neu-pressed text-texto-primario'
          : 'text-texto-secundario neu-hover'}
      `}>
        <div className="flex items-center gap-2.5">
          <div className={`neu-circle p-1.5 ${abierta ? 'shadow-none bg-buap-cyan/20' : ''}`}>
            <Icono className={`size-3.5 ${abierta ? 'text-buap-cyan' : 'text-texto-muted'}`} />
          </div>
          <span>{titulo}</span>
        </div>
        <ChevronRight className={`size-4 text-texto-muted transition-transform duration-200 ${abierta ? 'rotate-90' : ''}`} />
      </CollapsibleTrigger>
      <CollapsibleContent className="pl-2 mt-1">
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}

function SubSeccionEdificio({ edificio, items, activos, onToggle }) {
  const [abierta, setAbierta] = useState(false);

  if (!items || items.length === 0) return null;

  return (
    <Collapsible open={abierta} onOpenChange={setAbierta}>
      <CollapsibleTrigger className="flex items-center justify-between w-full px-4 py-1.5 text-xs font-medium text-texto-secundario hover:text-texto-primario transition-colors cursor-pointer rounded-lg neu-hover">
        <span>{edificio.nombre}</span>
        <ChevronRight className={`size-3 text-texto-muted transition-transform duration-200 ${abierta ? 'rotate-90' : ''}`} />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <GrupoCheckbox items={items} activos={activos} onToggle={onToggle} />
      </CollapsibleContent>
    </Collapsible>
  );
}

export function SidebarApp({ activos, onToggle, colapsado, onColapsar }) {
  const itemsEdificios = EDIFICIOS.map(e => ({ id: e.id, nombre: e.nombre }));

  return (
    <>
      {colapsado && (
        <button
          onClick={onColapsar}
          className="fixed top-4 left-4 z-50 neu-circle p-2.5 text-texto-primario cursor-pointer hover:text-buap-cyan transition-colors"
        >
          <Menu className="size-5" />
        </button>
      )}

      {!colapsado && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-40 lg:hidden"
          onClick={onColapsar}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full z-50 w-72 flex flex-col
          neu-panel
          transition-transform duration-300 ease-in-out
          ${colapsado ? '-translate-x-full' : 'translate-x-0'}
        `}
      >
        {/* Header fijo */}
        <div className="flex items-center justify-between p-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="neu-circle p-0.5">
              <img src={Logo} alt="Lobo Brújula" className="size-9 rounded-full" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-texto-primario font-display tracking-tight">
                Lobo Brújula
              </h1>
              <p className="text-[10px] text-buap-cyan font-medium tracking-wider">FCC BUAP</p>
            </div>
          </div>
          <button
            onClick={onColapsar}
            className="neu-circle p-2 text-texto-muted hover:text-texto-primario transition-colors cursor-pointer"
          >
            <PanelLeftClose className="size-4" />
          </button>
        </div>

        <div className="mx-4 h-px bg-gradient-to-r from-transparent via-buap-cyan/15 to-transparent" />

        {/* Contenido scrolleable */}
        <ScrollArea className="flex-1">
          <div className="py-3 px-2 space-y-1">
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
              <div className="mx-3 my-2 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
              <p className="px-4 py-1 text-xs text-texto-muted font-medium">Exteriores</p>
              <GrupoCheckbox items={EXTERIORES} activos={activos} onToggle={onToggle} />
            </SeccionColapsable>
          </div>

          <div className="p-4 mt-2">
            <div className="mx-2 h-px bg-gradient-to-r from-transparent via-buap-cyan/10 to-transparent mb-3" />
            <p className="text-[10px] text-texto-muted text-center">
              Facultad de Ciencias de la Computación
            </p>
          </div>
        </ScrollArea>
      </aside>
    </>
  );
}
