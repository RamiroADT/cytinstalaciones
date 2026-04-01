"use client"

import Image from "next/image"
import { Phone, Mail, MapPin } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function Footer() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <footer ref={ref} className="bg-foreground text-background py-12">
      <div className={`container mx-auto px-4 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg">
                <Image
                  src="/images/logo.jpg"
                  alt="C & T Instalaciones logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold">C & T Instalaciones</span>
                <span className="text-xs text-background/70">Servicios Integrales</span>
              </div>
            </div>
            <p className="text-background/70 text-sm leading-relaxed">
              Servicios profesionales de instalaciones para hogares y comercios en La Plata y alrededores.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Servicios</h3>
            <ul className="space-y-2 text-sm text-background/70">
              <li>Cámaras de Seguridad</li>
              <li>Monitoreo a Distancia</li>
              <li>Electricidad</li>
              <li>Agua</li>
              <li>Gas</li>
              <li>Pluviales y Cloacales</li>
              <li>Redes de Datos / Wi-Fi</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contacto</h3>
            <ul className="space-y-3 text-sm text-background/70">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <div className="flex flex-col gap-1">
                  <a href="tel:+542215378968" className="hover:text-background transition-colors">
                    221-537-8968
                  </a>
                  <a href="tel:+542215378968" className="hover:text-background transition-colors">
                    221-5378968
                  </a>
                  <a href="tel:+542216126943" className="hover:text-background transition-colors">
                    221-612-6943
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5" />
                <a href="mailto:carlos_calegari83@hotmail.com" className="hover:text-background transition-colors break-all">
                  carlos_calegari83@hotmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                La Plata y alrededores
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-background/50">
          <p>© {new Date().getFullYear()} C & T Instalaciones. Todos los derechos reservados.</p>
          <p>Responsable: Carlos Alberto Calegari</p>
        </div>
      </div>
    </footer>
  )
}
