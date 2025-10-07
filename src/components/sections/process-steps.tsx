import Image from 'next/image';
import React from 'react';

const processStepsData = [
  {
    step: 'Paso 1:',
    description: 'Conecta tu empresa a Cobre vía Portal o API.',
    imageUrl: 'https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686dd3ef682f4e13a97c6dfd_comp_7.avif',
  },
  {
    step: 'Paso 2:',
    description: 'Accede a nuestras llaves o la de tus clientes.',
    imageUrl: 'https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686dd3ef5b500e6bae39653c_comp_6.avif',
  },
  {
    step: 'Paso 3:',
    description: 'Paga y recauda en tiempo real, sin fricción ni horarios.',
    imageUrl: 'https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686dd3ef1ca1ef85b3903574_comp_9.avif',
  },
  {
    step: 'Paso 4:',
    description: 'Consulta y descarga tus movimientos en reportes on demand.',
    imageUrl: 'https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686dd3ef401c6a8f73bb97eb_comp_8.avif',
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