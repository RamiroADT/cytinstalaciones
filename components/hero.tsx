"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Phone, ArrowRight, Shield, Clock, Award } from "lucide-react"


export function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="inicio" className="relative overflow-hidden min-h-[600px] lg:min-h-[700px]">
      {/* Full-bleed background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-banner.jpg"
          alt="Casa moderna con instalaciones profesionales en La Plata"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Radial overlay - lighter in center, darker at edges for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/60" />
        <div className="absolute inset-0 bg-radial-gradient-to-edges" style={{
          backgroundImage: 'radial-gradient(circle at center top, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.5) 100%)'
        }} />
      </div>

      <div className="container relative mx-auto px-4 py-24 lg:py-36">
        <div className="mx-auto max-w-4xl text-center">
          <div className={`flex justify-center mb-6 transition-all duration-700 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}>
            <Image
              src="/images/logo.png"
              alt="C & T Instalaciones"
              width={160}
              height={160}
              className="drop-shadow-[0_0_30px_rgba(0,0,0,0.8)] object-contain"
              priority
            />
          </div>

          <h1 className={`text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl text-balance transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            Servicios Integrales de Instalaciones en La Plata
          </h1>

          <p className={`mt-6 text-lg leading-relaxed text-primary-foreground/85 max-w-2xl mx-auto text-pretty transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            Soluciones profesionales en electricidad, cámaras de seguridad, agua, gas, cloacales y redes de datos.
            Atención personalizada para hogares y comercios.
          </p>

          <div className={`mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            <Button size="lg" variant="secondary" className="w-full sm:w-auto text-base" asChild>
              <a href="#contacto">
                Solicitar presupuesto
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-base bg-transparent border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground" asChild>
              <a href="tel:+542215378968">
                <Phone className="mr-2 h-5 w-5" />
                221-537-8968
              </a>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className={`mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-primary-foreground/20 transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-foreground/10">
                <Shield className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-lg font-semibold text-primary-foreground">Garantía</span>
              <span className="text-sm text-primary-foreground/70">En todos los trabajos</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-foreground/10">
                <Clock className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-lg font-semibold text-primary-foreground">Horario extendido</span>
              <span className="text-sm text-primary-foreground/70">08:00 a 20:00 hs</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-foreground/10">
                <Award className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-lg font-semibold text-primary-foreground">Profesionalismo</span>
              <span className="text-sm text-primary-foreground/70">Trabajo de calidad</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
