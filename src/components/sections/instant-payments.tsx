import Image from "next/image";

const InstantPayments = () => {
  return (
    <div className="grid items-center gap-12 md:grid-cols-2 lg:gap-20">
      <div className="flex flex-col gap-6">
        <h2 className="font-display text-h2 font-bold leading-h2 text-text-dark">
          Pagos inmediatos, sin fricción ni horarios
        </h2>
        <p className="text-body leading-body text-text-medium">
          Con Cobre paga a cualquier persona en Colombia, sin importar dónde esté ni con qué entidad opere. Usa las llaves de tus aliados o proveedores como celular, cédula o correo, y paga instantáneamente con Cobre.
        </p>
        <div>
          <p className="font-semibold text-text-dark">
            ¿Qué resuelve tu empresa?
          </p>
          <ul className="mt-4 space-y-3">
            <li className="flex items-start">
              <span className="mr-3 pt-1 text-primary">•</span>
              <p className="m-0 text-body leading-body text-text-medium">
                Pagos a beneficiarios sin cuenta bancaria
              </p>
            </li>
            <li className="flex items-start">
              <span className="mr-3 pt-1 text-primary">•</span>
              <p className="m-0 text-body leading-body text-text-medium">
                Liquidaciones sin tiempos de corte ni demoras
              </p>
            </li>
            <li className="flex items-start">
              <span className="mr-3 pt-1 text-primary">•</span>
              <p className="m-0 text-body leading-body text-text-medium">
                Menos soporte por pagos fallidos o demorados
              </p>
            </li>
          </ul>
        </div>
      </div>
      <div className="flex justify-center md:justify-end">
        <Image
          src="https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686d8ece874d16e1f59cd8e4_bre-b_2.avif"
          alt="Ilustración de pagos 24/7 con símbolos de calendario, reloj y dólar"
          width={480}
          height={435}
          className="h-auto w-full max-w-md object-contain"
        />
      </div>
    </div>
  );
};

export default InstantPayments;