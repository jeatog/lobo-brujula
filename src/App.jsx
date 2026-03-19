import { LayoutPrincipal } from '@/components/plantillas/layout-principal';
import { useMarcadores } from '@/hooks/useMarcadores';

function App() {
  const { activos, marcadoresActivos, listaIdsModelo, toggleMarcador } = useMarcadores();

  return (
    <LayoutPrincipal
      activos={activos}
      marcadoresActivos={marcadoresActivos}
      listaIdsModelo={listaIdsModelo}
      onToggle={toggleMarcador}
    />
  );
}

export default App;
