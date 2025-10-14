import Image from 'next/image';
import type { StaticImageData } from 'next/image';
import RegistroImage from '@/img/paso1.png';
import DescargaImage from '@/img/paso2.png';
import PagoImage from '@/img/paso3.png';
import ConsultaImage from '@/img/paso4.png';
import React from 'react';

type ProcessStep = {
  step: string;
  description: string;
  imageUrl: string | StaticImageData;
};
const processStepsData = [
  {
    step: 'Paso 1:',
    description: 'Registrate en Bemovil completamente GRATIS  .',
    imageUrl: RegistroImage,
  },
  {
    step: 'Paso 2:',
    description: 'Descarga tu QR Bre-B y diligencia el formulario',
    imageUrl: DescargaImage,
  },
  {
    step: 'Paso 3:',
    description: 'Paga y recauda en tiempo real, sin fricción ni horarios.',
    imageUrl: PagoImage,
  },
  {
    step: 'Paso 4:',
    description: 'Consulta tus movimientos en reportes on demand.',
    imageUrl: ConsultaImage,
  },
];

const ProcessSteps = () => {
  return (
    <section className="bg-secondary">
      <div className="container py-20">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl font-bold leading-tight text-text-dark max-w-4xl mx-auto">
            Tus clientes no tienen que cambiar de comportamiento para pagarte y tú tampoco para pagar.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processStepsData.map((item, index) => (
            <div key={index} className="text-center">
              <Image
                src={item.imageUrl}
                alt=""
                width={128}
                height={128}
                className="h-32 w-auto mx-auto mb-8"
              />
              <div>
                <h3 className="text-lg font-semibold mb-4 text-secundary">{item.step}</h3>
                <p className="text-base leading-relaxed text-secundary">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSteps;