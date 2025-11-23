import { FocusCardsDemo } from "@/components/features/focus-demo";
import ContainerFluid from "@/components/ui/ContainerFluid";

// Componente de la nueva página que muestra las Focus Cards
export default function FocusCardsPage() {
  return (
    // 'pt-[65px]' es crucial para empujar el contenido hacia abajo y que no quede 
    // oculto detrás de tu barra de navegación fija.
    <div className="pt-[65px] min-h-screen bg-black text-white"> 
      
      {/* Contenedor para centrar y limitar el ancho del contenido */}
      <ContainerFluid className="py-12">
        <h1 className="text-4xl font-extrabold mb-10 text-center">
          Catálogo de Llantas Destacadas
        </h1>
        
        {/* Renderiza el componente que contiene las tarjetas de Aceternity UI */}
        <FocusCardsDemo /> 
      </ContainerFluid>
    </div>
  );
}