"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const BenefitItem = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div>
    <h3 className="font-body text-xl font-semibold text-white">{title}</h3>
    <p className="mt-2 text-sm text-gray-300">
      {children}
    </p>
  </div>
);

export default function FinalCta() {
  return (
    <section id="contact-us" className="bg-[#280A56]">
      <div className="container mx-auto max-w-6xl px-6 py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col text-white">
            <h2 className="font-display text-4xl lg:text-[48px] font-bold leading-tight text-gray-50">
              Hablemos sobre cómo transformar tu operación con Bemovil
            </h2>
            <p className="mt-4 text-base lg:text-lg text-gray-300">
              Completa el formulario y te contactaremos&nbsp;&nbsp;en menos de 24 horas hábiles
            </p>
            <div className="my-10 border-t border-gray-700 hidden lg:block" />
            <div className="space-y-8 hidden lg:block">
              <BenefitItem title="+ Instantáneo">
                Transfiere dinero a cualquier banco o billetera en segundos.
              </BenefitItem>
              <BenefitItem title="- Horarios bancarios restrictivos">
                Envía y recibe pagos cualquier día, a cualquier hora,
                <br />
                incluso festivos.
              </BenefitItem>
              <BenefitItem title="+Alcance nacional real">
                Llega a personas y negocios en cualquier entidad
                <br />
                financiera con Llave Bre-B.
              </BenefitItem>
            </div>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg">
          {/* ⚠️ AQUI VA EL IFRAME 
          Hemos eliminado la etiqueta <form> y todo su contenido 
          (Labels, Inputs, Selects y Button) para dar paso al formulario embebido.
          */}
  
            <iframe
            // 1. Reemplaza ESTA URL con la URL de tu formulario externo.
            src="https://5253161e.sibforms.com/serve/MUIFAH6gWaQhz3H4vqsVWFJUYEH6KVzawqhtxRGeJb4PMrIqQeF8-XGMjKccGPD6eqUBxs9z6mps8LDQAc3r-MDpSrwT9hIGF7aMPj-zgG2GmBJaNxZ58I_FW7O46WsnvnTRzc-u0WivJqpEUma2eCNCIIz1FJ73bMoyP2ZrwFzc0hO0txIP8_lV7mGARlpxI7XDhRv1_Y5jzIlk" 
    
            // 2. Establece el tamaño. Puedes usar clases de Tailwind para width/height
            width="100%" 
            height="1000px" // Ajusta la altura según sea necesario para que el formulario quepa bien
    
            // 3. Opciones de estilo recomendadas
            frameBorder="0" // Elimina el borde predeterminado del iframe
            allowFullScreen // Permite la visualización en pantalla completa
            // className="w-full h-full" // O usa clases de Tailwind si prefieres
            title="Formulario de contacto externo" // Es buena práctica para accesibilidad
            >
            {/* Contenido alternativo para navegadores que no soportan iframes */}
            Tu navegador no soporta iframes. Por favor, visita [URL_DEL_FORMULARIO_EXTERNO_AQUI].
            </iframe>
          </div>
        </div>
      </div>
    </section>
  );
}