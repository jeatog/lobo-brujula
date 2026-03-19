import { Check } from 'lucide-react';

/**
 * Grupo de checkboxes neumorficos reutilizable para seleccionar marcadores.
 */
export function GrupoCheckbox({ items, activos, onToggle }) {
  return (
    <div className="flex flex-wrap gap-2.5 px-3 py-2">
      {items.map((item) => {
        const activo = activos.has(item.id);
        return (
          <button
            key={item.id}
            onClick={() => onToggle(item.id)}
            className={`
              flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium
              transition-all duration-200 cursor-pointer
              ${activo
                ? 'neu-pressed text-buap-cyan'
                : 'neu-hover text-texto-secundario hover:text-texto-primario'}
            `}
          >
            <div className={`
              size-4 rounded-md flex items-center justify-center transition-all duration-200
              ${activo
                ? 'bg-buap-cyan text-buap-navy-dark shadow-[0_0_8px_rgba(0,181,226,0.3)]'
                : 'neu-pressed'}
            `}>
              {activo && <Check className="size-3" strokeWidth={3} />}
            </div>
            {item.nombre}
          </button>
        );
      })}
    </div>
  );
}
