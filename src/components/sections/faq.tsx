"use client";

import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqData = [
  {
    id: "item-1",
    question: "¿Qué es una llave BRE-B y cómo se usa?",
    answer: (
      <p>
        Es un identificador como tu número de celular, cédula o correo, que
        reemplaza el número de cuenta para recibir o enviar dinero. Con Bemovil,
        puedes usar llaves Bre-B para pagar o recaudar sin fricción y en
        segundos, sin importar el banco o billetera del otro lado.
      </p>
    ),
  },
  {
    id: "item-2",
    question: "¿Qué límites tienen las transacciones?",
    answer: (
      <p>
        Las transferencias inmediatas tienen un tope de aproximadamente $11
        millones COP por operación. Puedes hacer muchas operaciones al día, pero
        cada una debe respetar ese límite, según lo definido por el Banco de la
        República.
      </p>
    ),
  },
  {
    id: "item-3",
    question: "¿Esto reemplaza ACH?",
    answer: (
      <p>
        No del todo. Bre-B es una alternativa más moderna, rápida y disponible
        24/7, ideal para pagos inmediatos. ACH sigue siendo útil para
        operaciones mayores o programadas, pero Bre-B está diseñado para hacer
        más eficientes los pagos cotidianos.
      </p>
    ),
  },
  {
    id: "item-4",
    question: "¿Es solo para pagos o también para cobros?",
    answer: (
      <p>
        Sirve para ambos. Puedes usar Bemovil para{" "}
        <strong className="font-semibold text-inherit">enviar pagos inmediatos</strong> y también{" "}
        <strong className="font-semibold text-inherit">recibir</strong> cobros desde cualquier billetera
        o banco, gracias a las llaves interoperables o QR Bre-B. Todo llega en
        tiempo real y con trazabilidad.
      </p>
    ),
  },
  {
    id: "item-5",
    question: "¿Necesito integración técnica o lo puedo usar desde el portal?",
    answer: (
      <p>
        Puedes usar Bre-B desde el portal sin necesidad de desarrollo técnico.
        Si prefieres automatizar tus pagos y cobros, también puedes integrarte
        vía API. Ambas opciones están disponibles según el nivel de
        sofisticación de tu empresa.
      </p>
    ),
  },
];

export default function FaqSection() {
  const allItemValues = faqData.map((item) => item.id);
  const [value, setValue] = React.useState<string[]>([]);

  const expandAll = () => setValue(allItemValues);
  const collapseAll = () => setValue([]);

  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <div className="py-20">
            <div className="flex w-full items-center justify-between">
              <h2 className="font-display text-4xl font-bold text-text-dark">
                Preguntas frecuentes
              </h2>
              <div className="hidden items-center space-x-4 md:flex">
                <button
                  onClick={expandAll}
                  className="text-base font-medium text-primary hover:underline"
                >
                  Expandir todas
                </button>
                <button
                  onClick={collapseAll}
                  className="text-base font-medium text-primary hover:underline"
                >
                  Cerrar todas
                </button>
              </div>
            </div>
            
            <div className="mt-12">
              <Accordion
                type="multiple"
                value={value}
                onValueChange={setValue}
              >
                {faqData.map((item) => (
                  <AccordionItem value={item.id} key={item.id}>
                    <AccordionTrigger className="py-6 text-left text-lg font-normal text-text-dark hover:no-underline">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-6">
                      <div className="text-base leading-relaxed text-muted-foreground">
                        {item.answer}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
        </div>
      </div>
    </section>
  );
}