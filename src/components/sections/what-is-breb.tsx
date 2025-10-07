import React from 'react';
import Image from 'next/image';
import brebIllustration from '../../img/Gemini_Generated_Image_1ucb9g1ucb9g1ucb.png'; // Asegúrate de tener esta imagen en tu proyecto

const WhatIsBreb: React.FC = () => {
  return (
    <section className="bg-background">
      <div className="px-6 mx-auto max-w-[1200px]">
        <div className="py-16 md:py-20">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-x-12 gap-y-12">
            <div className="w-full lg:w-[48%]">
              <h2 className="font-display text-[36px] font-bold text-text-dark leading-[1.3] mb-6">
                ¿Qué es Bre-B?
              </h2>
              <div className="text-xl text-text-medium leading-[1.6]">
                Bre-B es el nuevo sistema de pagos inmediatos en Colombia que permite transferencias al instante entre cuentas bancarias, sin importar el banco de origen o destino.
                <br />
                <br />
                • Utiliza llaves en lugar de números de cuenta para identificar destinatarios y las cuentas en las que se recibirán los recursos transferidos.
                <br />
                {'‍'}
                <br />
                • Está enfocado en pagos persona a persona (P2P) y persona a comercio (P2M)
              </div>
            </div>
            <div className="w-full lg:w-[48%]">
              <Image
                src={brebIllustration}
                alt="Ilustración que representa la seguridad y facilidad de los pagos con Bre-B, mostrando un escudo, una llave y una huella digital en un teléfono móvil."
                width={570}
                height={523}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatIsBreb;