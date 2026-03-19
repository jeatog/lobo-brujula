import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

/**
 * Grupo de checkboxes reutilizable para seleccionar marcadores.
 * Renderiza una fila de checkboxes con labels.
 */
export function GrupoCheckbox({ items, activos, onToggle }) {
  return (
    <div className="flex flex-wrap gap-3 px-3 py-2">
      {items.map((item) => (
        <div key={item.id} className="flex items-center gap-1.5">
          <Checkbox
            id={item.id}
            checked={activos.has(item.id)}
            onCheckedChange={() => onToggle(item.id)}
            className="border-texto-secundario data-[state=checked]:bg-buap-cyan data-[state=checked]:border-buap-cyan"
          />
          <Label
            htmlFor={item.id}
            className="text-xs text-texto-secundario cursor-pointer hover:text-texto-primario transition-colors"
          >
            {item.nombre}
          </Label>
        </div>
      ))}
    </div>
  );
}
