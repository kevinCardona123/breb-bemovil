import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const AutomaticReports = () => {
  return (
    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
      {/* Image on the left */}
      <div className="w-full lg:w-1/2">
        <Image
          src="https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686d8ecef2e87872930cd703_bre-b_3.avif"
          alt="Illustration showing a magnifying glass over a computer screen with financial data, representing automatic reports"
          width={540} // Estimated from layout
          height={480} // Estimated from layout
          className="rounded-2xl w-full h-auto object-cover"
        />
      </div>

      {/* Text content on the right */}
      <div className="w-full lg:w-1/2">
        <div className="mb-8">
          <h2 className="font-display text-h2 font-bold text-text-dark mb-6 leading-h2">
            Reportes que antes tomaban días, <br />
            ahora son automáticos
          </h2>
          <div className="space-y-6">
            <p className="text-text-medium text-body leading-body">
              Cobre convierte cada transacción en información útil para tu
              negocio. Cada movimiento a través de Bre-B queda registrado con
              trazabilidad completa, listo para generar reportes y
              descargarlos on-demand.
            </p>
            <div className="space-y-3">
              <p className="font-bold text-text-dark text-body">
                ¿Qué resuelve tu empresa?
              </p>
              <ul className="space-y-2 text-text-medium text-body leading-body">
                <li className="flex">
                  <span className="mr-3">•</span>
                  <span>Reportes automáticos en tiempo real</span>
                </li>
                <li className="flex">
                  <span className="mr-3">•</span>
                  <span>Exportables y listos para contabilidad o auditoría</span>
                </li>
                <li className="flex">
                  <span className="mr-3">•</span>
                  <span>
                    Datos consistentes sin reprocesos ni errores manuales
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div>
          <Link
            href="#contact-us"
            className="inline-flex items-center justify-center px-8 py-4 rounded-md text-button font-semibold text-primary-foreground bg-foreground hover:bg-[#2A2A2A] transition-colors"
          >
            Conoce Más
            <ChevronRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AutomaticReports;