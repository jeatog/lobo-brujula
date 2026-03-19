import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Info } from 'lucide-react';

/**
 * Dialogo de creditos del proyecto.
 */
export function DialogoCreditos() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="text-texto-muted hover:text-texto-primario hover:bg-superficie-clara/30"
        >
          <Info className="size-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-buap-navy-dark border-white/10 sombra-neumorfica text-texto-primario max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center font-display text-buap-cyan">
            Lobo Brújula
          </DialogTitle>
        </DialogHeader>
        <div className="text-center space-y-4 py-4">
          <p className="text-sm text-texto-secundario">
            Mapa interactivo del campus de la Facultad de Ciencias de la Computación - BUAP
          </p>
          <div className="space-y-2">
            <p className="text-xs text-texto-muted font-medium uppercase tracking-wider">
              Desarrollado por
            </p>
            <div className="space-y-1 text-sm text-texto-secundario">
              <p>Díaz Aguilar Raymundo</p>
              <p>Frías Álvarez Juan Antonio</p>
              <p>Jiménez Morales Angelina</p>
              <p>Pérez González Luis Enrique</p>
              <p>Toledo García Jesús Alejandro</p>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-xs text-texto-muted font-medium uppercase tracking-wider">
              Modernización
            </p>
            <div className="space-y-1 text-sm text-texto-secundario">
              <p>Jesús Alejandro Toledo García</p>
              <p>Claude Code</p>
            </div>
          </div>
          <p className="text-xs text-texto-muted">
            Proyecto universitario - FCC BUAP
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
