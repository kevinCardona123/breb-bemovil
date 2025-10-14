"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

// Eliminamos las importaciones no utilizadas de Shadcn/UI/React (Button, Input, Label, Select, etc.)
// Mantenemos Card y CardContent para el contenedor con estilo.
import { Card, CardContent } from "@/components/ui/card";

// Definiciones de datos originales (aunque ya no se usan en el formulario, las mantenemos para no romper el archivo)
const countries = [
  { name: "United States", code: "+1" },
  { name: "Colombia", code: "+57" },
  { name: "Mexico", code: "+52" },
  { name: "Argentina", code: "+54" },
  { name: "Spain", code: "+34" },
  { name: "Brazil", code: "+55" },
  { name: "Chile", code: "+56" },
  { name: "Peru", code: "+51" },
];

const transactionVolumes = [
  "Menos de $5,000,000,000 COP",
  "$5,000,000,000 - $15,000,000,000 COP",
  "$15,000,000,000 - $30,000,000,000 COP",
  "$30,000,000,000 - $50,000,000,000 COP",
  "Más de $50,000,000,000 COP",
];

// ⚠️ Componente HeroForm Modificado para usar Iframe
const HeroForm = () => {
  // Ya no necesitamos el estado de React (useState) ni la lógica compleja.

  // 🚨 IMPORTANTE: Reemplaza 'URL_DEL_FORMULARIO_EXTERNO_AQUI' con la URL real de tu formulario.
  const externalFormUrl = "https://5253161e.sibforms.com/serve/MUIFAH6gWaQhz3H4vqsVWFJUYEH6KVzawqhtxRGeJb4PMrIqQeF8-XGMjKccGPD6eqUBxs9z6mps8LDQAc3r-MDpSrwT9hIGF7aMPj-zgG2GmBJaNxZ58I_FW7O46WsnvnTRzc-u0WivJqpEUma2eCNCIIz1FJ73bMoyP2ZrwFzc0hO0txIP8_lV7mGARlpxI7XDhRv1_Y5jzIlk"; 
  
  return (
    // Mantenemos la Card para que el iframe tenga el mismo estilo de contenedor (fondo, redondeo, sombra)
    <Card className="bg-secondary text-foreground p-8 rounded-[20px] shadow-2xl border-0">
      <CardContent className="p-0">
        {/* Usamos un div con la clase 'space-y-6' solo para mantener el espaciado si es necesario, pero es opcional */}
        <div className="space-y-6"> 
            
          {/* Implementación del Iframe */}
          <iframe
            src={externalFormUrl} 
            width="100%" 
            height="850px" // Ajusta esta altura para que el formulario se vea completo
            frameBorder="0" 
            allowFullScreen
            title="Formulario de contacto de la Hero Section"
            // Puedes añadir más estilos si el formulario externo necesita más espacio vertical
            className="w-full h-[850px] overflow-hidden" 
          />
          
        </div>
      </CardContent>
    </Card>
  );
};


export default function HeroSection() {
  const handleScroll = (e: any) => {
    // Prevent default anchor navigation
    if (e && typeof e.preventDefault === "function") e.preventDefault();
    const el = document.getElementById("contact-us");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      // Fallback: change hash (will jump in some browsers)
      window.location.hash = "#contact-us";
    }
  };
    return (
        <section className="relative bg-[#0d1217] text-gray-100 overflow-hidden">
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_100%,#1e3a5f,#0d1217_52%)]" />
            <Image
                src="https://cdn.prod.website-files.com/67e310fc26a7ea5ef01f179f/686d8f46b1c5c45b141cd865_shutterstock_2460919787-3.avif"
                alt="Person using a computer"
                layout="fill"
                objectFit="cover"
                className="z-10 opacity-[0.18]"
                quality={100}
                priority
            />

            {/* El div de superposición (overlay) con el color de la marca */}
            <div 
            className="absolute inset-0 z-20" // Se superpone completamente al padre, encima de la imagen
            style={{ 
            backgroundColor: '#280a56', 
            opacity: 0.5 // Ajusta esta opacidad para mezclar el color con la imagen de abajo
            }} 
            />
            <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 py-24 sm:py-32">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-16 items-center">
                    <div className="text-center lg:text-left">
                        <h1 className="font-display text-[40px] md:text-[56px] leading-[1.1] font-bold text-white">
                            Pagos empresariales<br />desde Bre-B
                        </h1>
                        <p className="mt-6 text-xl text-gray-200 leading-relaxed">
                            Recauda y paga al instante 24/7 a tus usuarios, nómina o proveedores con cualquier banco.
                        </p>
            <div className="mt-10">
              <motion.a
                href="#contact-us"
                onClick={handleScroll}
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 text-base font-semibold rounded-md shadow-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                whileHover={{ translateY: -3 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                Comienza hoy
                <ChevronRight className="ml-2 h-5 w-5" />
              </motion.a>
            </div>
                    </div>
                    <div className="w-full max-w-lg mx-auto lg:max-w-none">
                        {/* 🚀 Aquí se renderiza el HeroForm con el Iframe */}
                        <HeroForm />
                    </div>
                </div>
            </div>
        </section>
    );
}