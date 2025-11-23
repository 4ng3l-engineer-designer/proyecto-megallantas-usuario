"use client";
import React from "react";
import { HeroParallax } from "../ui/hero-parallax";

export function HeroDemo() {
  return <HeroParallax products={products} />;
}
export const products = [
  {
    title: "Llanta Deportiva", // Edita el texto que aparece al pasar el mouse
    link: "/productos/deportiva", // Edita el enlace de la tarjeta
    thumbnail: 
      "/assets/logos/ALLIANCE.jpg", // <-- ¡Ruta a tu primera imagen!
  },
  {
    title: "Llanta 4x4 Premium",
    link: "/productos/4x4",
    thumbnail: 
      "/assets/logos/BKTLLANTAS.jpg", // <-- ¡Ruta a tu segunda imagen!
  },
  {
    title: "Alineación y Balanceo",
    link: "/servicios/alineacion",
    thumbnail:
      "/assets/logos/images.png", // Usa una de tus imágenes
  },
  {
    title: "Llanta Urbana",
    link: "/productos/urbana",
    thumbnail:
      "/assets/logos/linglong.png",
  },
  {
    title: "Promociones Semanales",
    link: "/promociones",
    thumbnail:
      "/assets/logos/company-logo.webp",
  },

  // FILA 2 (Siguientes 5 imágenes)
  {
    title: "Revisión Gratuita",
    link: "/servicios/revision",
    thumbnail:
      "/assets/logos/Logo_Kumho_Web.jpg",
  },
  {
    title: "Neumáticos de Carga",
    link: "/productos/carga",
    thumbnail:
      "/assets/logos/logo-jinyu.jpg",
  },
  {
    title: "Neumáticos de Carga",
    link: "/productos/carga",
    thumbnail:
      "/assets/logos/TRIANGLE-LLANTAS-REDES-SOCIALES-LOGO.jpg",
  },

  {
    title: "Algochurn",
    link: "https://algochurn.com",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/algochurn.png",
  },
  {
    title: "Aceternity UI",
    link: "https://ui.aceternity.com",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/aceternityui.png",
  },
  {
    title: "Tailwind Master Kit",
    link: "https://tailwindmasterkit.com",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/tailwindmasterkit.png",
  },
  {
    title: "SmartBridge",
    link: "https://smartbridgetech.com",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/smartbridge.png",
  },
  {
    title: "Renderwork Studio",
    link: "https://renderwork.studio",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/renderwork.png",
  },

  {
    title: "Creme Digital",
    link: "https://cremedigital.com",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/cremedigital.png",
  },
  {
    title: "Golden Bells Academy",
    link: "https://goldenbellsacademy.com",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/goldenbellsacademy.png",
  },
  {
    title: "Invoker Labs",
    link: "https://invoker.lol",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/invoker.png",
  },
  {
    title: "E Free Invoice",
    link: "https://efreeinvoice.com",
    thumbnail:
      "https://aceternity.com/images/products/thumbnails/new/efreeinvoice.png",
  },
];
