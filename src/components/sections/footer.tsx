"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const SocialLink = ({
  href,
  src,
  alt,
}: {
  href: string;
  src: string;
  alt: string;
}) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    <Image
      src={src}
      alt={alt}
      width={32}
      height={32}
      className="w-8 h-8 object-contain"
    />
  </a>
);

const FooterLink = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => (
  <li>
    <a
      href={href}
      className="text-sm text-[#f5f5f7] hover:text-white transition-colors"
    >
      {children}
    </a>
  </li>
);

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      className="bg-[#280a56] pt-[60px] pb-10 text-white font-body"
    >
      <div className="max-w-[1140px] mx-auto px-6">

        
        

        <div className="mt-10 pt-6 border-t border-white/20 flex flex-col md:flex-row justify-between items-center text-center gap-4 text-xs text-[#f5f5f7]">
          <a
            href="https://www.cobre.com/politica-de-tratamiento-de-datos-y-seguridad"
            className="hover:text-white transition-colors"
          >
            Políticas de privacidad
          </a>
          <p className="hover:text-white transition-colors">© 2025 Bemovil / All rights reserved.
            
          </p>
          <a
            href="https://www.cobre.com/terminos-y-condiciones"
            className="hover:text-white transition-colors"
          >
            Términos y condiciones
          </a>
        </div>
      </div>
    </footer>
  );
}