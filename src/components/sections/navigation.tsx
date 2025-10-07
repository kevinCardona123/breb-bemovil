import Link from 'next/link';
import * as React from 'react';
import Image from 'next/image'; // 👈 1. Importa el componente Image
import bemovilLogo from '../../img/logo_be.png'; 

// Reemplazando CobreLogo
const BemovilLogo = (props: { width?: number; height?: number; className?: string }) => {
  // Las propiedades width y height son opcionales para tipado,
  // pero son REQUERIDAS por el componente Image.
  // Si no las proporcionas como props, debes definirlas aquí.

  return (
    <Image
      // 3. Pasa el objeto de importación como la prop `src`
      src={bemovilLogo} 
      
      // 4. Define el tamaño. Next.js LO REQUIERE para evitar 'layout shift'.
      // Utiliza las props pasadas, o valores por defecto.
      width={props.width || 60} 
      height={props.height || 60} 

      // 5. Un texto alternativo (ALT) es OBLIGATORIO por accesibilidad
      alt="Bemovil Logo"
      
      // 6. Puedes pasar props adicionales como className, etc.
      className={props.className}
      
      // Opcional: Define cómo debe ajustarse la imagen (ej: 'responsive', 'fill', 'fixed')
      // En este caso, 'fixed' o un valor por defecto es apropiado para un logo.
    />
  );
};



const Navigation = () => {
  return (
    <header
      role="banner"
      className="fixed top-0 left-0 right-0 z-50 bg-background shadow-sm"
    >
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="https://www.bemovil.net" aria-label="home">
          <BemovilLogo />
        </Link>
        <div className="flex items-center">
          <a
            href="https://www.cobre.com/breb-empresas-ads#contact-us"
            className="text-base font-semibold text-foreground bg-background border border-border hover:bg-secondary px-6 py-2.5 rounded-md transition-colors"
          >
            Registrarme
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
