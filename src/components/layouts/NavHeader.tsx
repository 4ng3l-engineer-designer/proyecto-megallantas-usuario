import { cn } from "@/lib/utils";
import React from "react";
import NavHeaderMenu from "./NavHeader.Menu";
import NavHeaderBrand from "./NavHeader.Brand";
import ContainerFluid from "../ui/ContainerFluid";
import { Button } from "../ui/button";
import Link from "next/link";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import ButtonToggleTheme from "../user-preferences/ButtonToggleTheme";

type Props = {
  positionMenu?: "left" | "right" | "center";
} & React.HTMLAttributes<HTMLElement>;

export default function NavHeader({
  className,
  positionMenu,
  ...props
}: Props) {
  return (
    <nav
      className={cn(
        // Estilos de la barra de navegación (fixed, fondo, blur)
        `bg-background/95 fixed z-[100] flex h-[65px] w-full items-center  justify-center border-b backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:border-gray-500 dark:supports-[backdrop-filter]:bg-black/60`,
        className
      )}
      {...props}
    >
      <ContainerFluid className="flex justify-between">
        {/* Lado Izquierdo: Marca y Menú principal (solo Productos) */}
        <div className="flex gap-4">
          <NavHeaderBrand href={"/"}></NavHeaderBrand>
          <NavHeaderMenu className="hidden lg:block"></NavHeaderMenu>
        </div>

        {/* Lado Derecho: Tema y Login */}
        <div className="flex items-center gap-4">
          {/* Botón de Tema (Negro/Blanco) - Visible en MD y superior */}
          <div className="preferences  hidden items-center gap-4 md:flex">
            <ButtonToggleTheme></ButtonToggleTheme>
          </div>

          {/* Botón de Login (Visible en SM y superior) */}
          <div className="hidden gap-4 sm:flex">
            <Button asChild variant={"outline"}>
              <Link href={"/login"}>Login</Link>
            </Button>
            {/* El botón "Get in touch!" ha sido ELIMINADO de aquí */}
          </div>

          {/* Contenedor del menú móvil (Sheet) - Visible solo en LG e inferior */}
          <div className="sheet-container flex items-center lg:hidden">
            {/* Botón de Tema en móvil */}
            <ButtonToggleTheme className="block md:hidden"></ButtonToggleTheme>
            
            <Sheet>
              <SheetTrigger>
                <Menu></Menu>
              </SheetTrigger>
              <SheetContent className="pt-20">
                <SheetHeader>
                  <SheetTitle>Menú Móvil</SheetTitle>
                </SheetHeader>
                <NavHeaderMenu className="flex flex-col gap-4 mt-4" />
                {/* Agregamos solo el botón de Login en el menú móvil */}
                <div className="flex flex-col gap-4 mt-8">
                  <Button asChild variant={"outline"}>
                    <Link href={"/login"}>Login</Link>
                  </Button>
                  {/* El botón "Get in touch!" ha sido ELIMINADO de aquí */}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </ContainerFluid>
    </nav>
  );
}