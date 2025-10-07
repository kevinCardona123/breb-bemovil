import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const features = [
    {
        title: "Recaudos en tiempo real",
        description: "Bre-B permite que cualquier persona pague usando la app o billetera que ya tiene. Gracias a las llaves interoperables, tú recibes el dinero con trazabilidad y de manera instantánea.",
        benefitsTitle: "¿Qué resuelve tu empresa?",
        benefits: [
            "Pagos desde regiones sin cobertura bancaria Inclusión financiera real, sin fricción",
            "Mayor alcance comercial sin nuevos procesos",
        ],
        image: "https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686d8ece5e76fde5c53beaa3_bre-b_1.avif",
        imageAlt: "Ilustración de personas con símbolos de dólar, representando recaudos en tiempo real.",
        layout: "image-left"
    },
    {
        title: "Pagos inmediatos, sin fricción ni horarios",
        description: "Con Cobre paga a cualquier persona en Colombia, sin importar dónde esté ni con qué entidad opere. Usa las llaves de tus aliados o proveedores como celular, cédula o correo, y paga instantáneamente con Cobre.",
        benefitsTitle: "¿Qué resuelve tu empresa?",
        benefits: [
            "Pagos a beneficiarios sin cuenta bancaria",
            "Liquidaciones sin tiempos de corte ni demoras",
            "Menos soporte por pagos fallidos o demorados"
        ],
        image: "https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686d8ece874d16e1f59cd8e4_bre-b_2.avif",
        imageAlt: "Ilustración de un calendario y un reloj, simbolizando pagos inmediatos sin horarios.",
        layout: "image-right"
    },
    {
        title: ["Reportes que antes tomaban días,", "ahora son automáticos"],
        description: "Cobre convierte cada transacción en información útil para tu negocio. Cada movimiento a través de Bre-B queda registrado con trazabilidad completa, listo para generar reportes y descargarlos on-demand.",
        benefitsTitle: "¿Qué resuelve tu empresa?",
        benefits: [
            "Reportes automáticos en tiempo real",
            "Exportables y listos para contabilidad o auditoría",
            "Datos consistentes sin reprocesos ni errores manuales"
        ],
        image: "https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686d8ecef2e87872930cd703_bre-b_3.avif",
        imageAlt: "Ilustración de un tablero con reportes y una lupa, representando reportes automáticos.",
        layout: "image-left",
        cta: {
            text: "Conoce Más",
            href: "#contact-us"
        }
    }
];


const RealTimeCollections = () => {
    return (
        <section className="bg-white py-20 lg:py-24">
            <div className="mx-auto max-w-[1200px] px-6">
                <div className="text-center mb-16 lg:mb-20">
                    <h2 className="font-display text-4xl font-bold text-foreground">
                        ¿Cómo Cobre permite potenciar tus <br /> operaciones a partir de Bre-B?
                    </h2>
                    <p className="mt-4 text-xl text-muted-foreground max-w-3xl mx-auto">
                        Recibe pagos por Bre-B y transfiere al instante con las soluciones <br className="hidden md:block" /> de Cobre para pagos inmediatos.
                    </p>
                </div>

                <div className="space-y-20 lg:space-y-24">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className={`flex flex-col items-center gap-12 lg:gap-24 ${
                                feature.layout === 'image-left' ? 'md:flex-row-reverse' : 'md:flex-row'
                            }`}
                        >
                            <div className="flex-1">
                                <h3 className="font-body text-3xl font-semibold text-foreground tracking-tight leading-snug">
                                    {Array.isArray(feature.title) ? (
                                        <>
                                            {feature.title[0]}<br />{feature.title[1]}
                                        </>
                                    ) : (
                                        feature.title
                                    )}
                                </h3>
                                <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                                    {feature.description}
                                </p>
                                <p className="mt-6 text-base text-foreground font-bold">
                                    {feature.benefitsTitle}
                                </p>
                                <ul className="mt-4 space-y-2">
                                    {feature.benefits.map((benefit, i) => (
                                        <li key={i} className="flex items-start">
                                            <span className="text-foreground mr-3 mt-1 text-lg leading-none">•</span>
                                            <span className="text-base text-muted-foreground">{benefit}</span>
                                        </li>
                                    ))}
                                </ul>

                                {feature.cta && (
                                    <div className="mt-8">
                                        <Link
                                            href={feature.cta.href}
                                            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-primary-foreground bg-primary rounded-md hover:bg-primary/90 transition-colors"
                                        >
                                            {feature.cta.text}
                                            <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                )}
                            </div>
                             <div className="flex-1">
                                <Image
                                    src={feature.image}
                                    alt={feature.imageAlt}
                                    width={500}
                                    height={400}
                                    className="w-full h-auto object-contain"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RealTimeCollections;