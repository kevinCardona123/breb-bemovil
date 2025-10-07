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
    description: "Carga un archivo o automatiza el envío de múltiples pagos locales en segundos, sin importar la entidad destino.",
  },
  {
    icon: "https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686dd3ef06f30e27ed32d07e_comp_5.avif",
    title: "Para aseguradoras y cooperativas",
    description: "Envío de pagos inmediatos a beneficiarios en todo el país, incluso sin cuenta bancaria tradicional, usando llaves como celular o cédula.",
  },
  {
    icon: "https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686dd3ef5b500e6bae39653c_comp_6.avif",
    title: "Para empresas logísticas y marketplaces",
    description: "Pagos diarios o por demanda a aliados o terceros, con confirmación instantánea y sin fricciones contables.",
  },
  {
    icon: "https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686dd3ef682f4e13a97c6dfd_comp_7.avif",
    title: "Para comercios con recaudo presencial",
    description: "Recauda con llaves Bre-B desde cualquier billetera o banco, sin necesidad de datáfono y con visibilidad del ingreso en segundos.",
  },
];

const largeImageSrc = "https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686d8ecfc5ece48f5374d6ea_bre-b.avif";

const UseCasesSection = () => {
  return (
    <section className="bg-background py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          <div>
            <h2 className="font-display text-4xl font-bold text-text-dark mb-8">
              Casos de uso reales
            </h2>
            <div className="flex flex-col">
              {useCasesData.map((useCase, index) => (
                <div 
                  key={index}
                  className={`flex items-start gap-6 ${index > 0 ? 'pt-8' : ''} ${index < useCasesData.length - 1 ? 'pb-8 border-b border-border' : ''}`}
                >
                  <Image
                    src={useCase.icon}
                    alt=""
                    width={56}
                    height={56}
                    className="w-14 h-14 object-contain flex-shrink-0 mt-1"
                  />
                  <div>
                    <p className="text-base text-text-medium leading-relaxed">
                      <strong className="font-bold text-text-dark block mb-1">
                        {useCase.title}
                      </strong>
                      {useCase.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block">
            <Image
              src={largeImageSrc}
              alt=""
              width={540}
              height={540}
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCasesSection;