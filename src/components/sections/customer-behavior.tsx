import Image from 'next/image';

interface UseCase {
  icon: string;
  title: string;
  description: string;
}

const useCasesData: UseCase[] = [
  {
    icon: "https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686dd3ef3daabf7e0dab88e1_comp_4.avif",
    title: "Para fintechs, tecnológicas y SaaS",
    description: "Carga un archivo o automatiza el envío de múltiples pagos locales en segundos, sin importar la entidad destino."
  },
  {
    icon: "https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686dd3ef06f30e27ed32d07e_comp_5.avif",
    title: "Para aseguradoras y cooperativas",
    description: "Envío de pagos inmediatos a beneficiarios en todo el país, incluso sin cuenta bancaria tradicional, usando llaves como celular o cédula."
  },
  {
    icon: "https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686dd3ef5b500e6bae39653c_comp_6.avif",
    title: "Para empresas logísticas y marketplaces",
    description: "Pagos diarios o por demanda a aliados o terceros, con confirmación instantánea y sin fricciones contables."
  },
  {
    icon: "https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686dd3ef682f4e13a97c6dfd_comp_7.avif",
    title: "Para comercios con recaudo presencial",
    description: "Recauda con llaves Bre-B desde cualquier billetera o banco, sin necesidad de datáfono y con visibilidad del ingreso en segundos."
  }
];

interface Step {
  icon: string;
  title: string;
  description: string;
}

const stepsData: Step[] = [
  {
    icon: "https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686dd3ef682f4e13a97c6dfd_comp_7.avif",
    title: "Paso 1:",
    description: "Conecta tu empresa a Cobre vía Portal o API."
  },
  {
    icon: "https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686dd3ef5b500e6bae39653c_comp_6.avif",
    title: "Paso 2:",
    description: "Accede a nuestras llaves o la de tus clientes."
  },
  {
    icon: "https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686dd3ef1ca1ef85b3903574_comp_9.avif",
    title: "Paso 3:",
    description: "Paga y recauda en tiempo real, sin fricción ni horarios."
  },
  {
    icon: "https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686dd3ef401c6a8f73bb97eb_comp_8.avif",
    title: "Paso 4:",
    description: "Consulta y descarga tus movimientos en reportes on demand."
  }
];

const CustomerBehavior = () => {
  return (
    <div className="bg-background">
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display text-4xl font-bold text-text-dark mb-10 leading-[1.3]">
                Casos de uso reales
              </h2>
              <div className="space-y-8">
                {useCasesData.map((useCase, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <Image src={useCase.icon} alt="" width={40} height={40} className="flex-shrink-0 mt-1" />
                    <p className="text-base text-text-medium leading-[1.6]">
                      <strong className="font-semibold text-text-dark">{useCase.title}</strong>
                      <br />
                      {useCase.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center">
              <Image 
                src="https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686d8ecfc5ece48f5374d6ea_bre-b.avif"
                alt="Ilustración del sistema Bre-B"
                width={540}
                height={513}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center">
            <h2 className="font-display text-4xl font-bold text-text-dark max-w-[900px] mx-auto leading-[1.3]">
              Tus clientes no tienen que cambiar de comportamiento para pagarte y tú tampoco para pagar.
            </h2>
          </div>
          <div className="mt-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {stepsData.map((step, index) => (
                <div key={index}>
                  <Image src={step.icon} alt="" width={64} height={64} className="mb-6" />
                  <h3 className="font-body text-xl font-semibold text-primary mb-2 leading-[1.4]">
                    {step.title}
                  </h3>
                  <p className="text-base text-text-medium leading-[1.6]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CustomerBehavior;