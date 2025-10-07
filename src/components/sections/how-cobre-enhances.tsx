import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface FeatureCardProps {
  title: React.ReactNode;
  description: React.ReactNode;
  imageUrl: string;
  imageAlt: string;
  imageOnLeft?: boolean;
  cta?: {
    text: string;
    href: string;
  };
}

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, imageUrl, imageAlt, imageOnLeft = false, cta }) => {
  const textContent = (
    <div className="lg:w-1/2">
      <h3 className="font-display text-4xl font-bold text-text-dark">{title}</h3>
      <div className="mt-6 text-base leading-relaxed text-text-medium">
        {description}
      </div>
      {cta && (
        <div className="mt-8">
          <Link href={cta.href} className="inline-flex items-center gap-2 rounded-md bg-primary px-8 py-4 font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
            {cta.text}
            <ChevronRight className="h-5 w-5" strokeWidth={2} />
          </Link>
        </div>
      )}
    </div>
  );

  const imageContent = (
    <div className="lg:w-1/2">
      <Image
        src={imageUrl}
        alt={imageAlt}
        width={550}
        height={450}
        className="h-auto w-full object-contain"
      />
    </div>
  );

  return (
    <div className={`flex flex-col items-center gap-12 lg:gap-20 ${imageOnLeft ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
      {textContent}
      {imageContent}
    </div>
  );
};

const DescriptionOne = () => (
  <>
    <p>Bre-B permite que cualquier persona pague usando la app o billetera que ya tiene. Gracias a las llaves interoperables, tú recibes el dinero con trazabilidad y de manera instantánea.</p>
    <p className="mt-6"><strong className="font-semibold text-text-dark">¿Qué resuelve tu empresa?</strong></p>
    <div className="mt-4 space-y-2">
      <p>• Pagos desde regiones sin cobertura bancariaInclusión financiera real, sin fricción</p>
      <p>• Mayor alcance comercial sin nuevos procesos</p>
    </div>
  </>
);

const DescriptionTwo = () => (
  <>
    <p>Con Bemovil paga a cualquier persona en Colombia, sin importar dónde esté ni con qué entidad opere. Usa las llaves de tus aliados o proveedores como celular, cédula o correo, y paga instantáneamente con Bemovil.</p>
    <p className="mt-6"><strong className="font-semibold text-text-dark">¿Qué resuelve tu empresa?</strong></p>
    <div className="mt-4 space-y-2">
      <p>• Pagos a beneficiarios sin cuenta bancaria</p>
      <p>• Liquidaciones sin tiempos de corte ni demoras</p>
      <p>• Menos soporte por pagos fallidos o demorados</p>
    </div>
  </>
);

const DescriptionThree = () => (
    <>
      <p>Bemovil convierte cada transacción en información útil para tu negocio. Cada movimiento a través de Bre-B queda registrado con trazabilidad completa, listo para generar reportes y descargarlos on-demand.</p>
      <p className="mt-6"><strong className="font-semibold text-text-dark">¿Qué resuelve tu empresa?</strong></p>
      <div className="mt-4 space-y-2">
        <p>• Reportes automáticos en tiempo real</p>
        <p>• Exportables y listos para contabilidad o auditoría</p>
        <p>• Datos consistentes sin reprocesos ni errores manuales</p>
      </div>
    </>
  );

const HowCobreEnhances = () => {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <h2 className="font-display text-4xl font-bold text-text-dark md:text-5xl">
            ¿Cómo Bemovil permite potenciar tus <br />
            operaciones a partir de Bre-B?
          </h2>
          <p className="mx-auto mt-4 max-w-4xl text-xl text-text-medium">
            Recibe pagos por Bre-B y transfiere al instante con las soluciones <br />
            de Bemovil para pagos inmediatos.
          </p>
        </div>
        <div className="mt-20 flex flex-col gap-20">
          <FeatureCard
            title="Recaudos en tiempo real"
            description={<DescriptionOne />}
            imageUrl="https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686d8ece5e76fde5c53beaa3_bre-b_1.avif"
            imageAlt="Ilustración de personas haciendo una transacción que representa los recaudos en tiempo real"
            imageOnLeft={false}
          />
          <FeatureCard
            title="Pagos inmediatos, sin fricción ni horarios"
            description={<DescriptionTwo />}
            imageUrl="https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686d8ece874d16e1f59cd8e4_bre-b_2.avif"
            imageAlt="Ilustración de un calendario y un reloj que simboliza pagos inmediatos sin horarios"
            imageOnLeft={true}
          />
          <FeatureCard
            title={
              <>
                Reportes que antes tomaban días, <br />
                ahora son automáticos
              </>
            }
            description={<DescriptionThree />}
            imageUrl="https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686d8ecef2e87872930cd703_bre-b_3.avif"
            imageAlt="Ilustración de un panel de control con una lupa para representar reportes automáticos"
            imageOnLeft={false}
            cta={{
              text: 'Conoce Más',
              href: '#contact-us',
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default HowCobreEnhances;