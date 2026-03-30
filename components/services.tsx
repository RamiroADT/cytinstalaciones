"use client"

import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const services = [
  {
    image: "/images/service-cameras.jpg",
    title: "Cámaras de Seguridad",
    description: "Instalación profesional de sistemas de videovigilancia para hogares y comercios. Equipos de alta resolución con visión nocturna.",
  },
  {
    image: "/images/service-monitoring.jpg",
    title: "Monitoreo a Distancia",
    description: "Acceso remoto a sus cámaras desde cualquier dispositivo. Configure alertas y visualice en tiempo real desde su celular.",
  },
  {
    image: "/images/service-electricity.jpg",
    title: "Electricidad",
    description: "Instalaciones eléctricas completas, tableros, cableado, iluminación y solución de fallas. Trabajo con normas de seguridad.",
  },
  {
    image: "/images/service-water.jpg",
    title: "Agua",
    description: "Instalación y reparación de cañerías, tanques, bombas, grifería y sistemas de agua fría y caliente.",
  },
  {
    image: "/images/service-gas.jpg",
    title: "Gas",
    description: "Instalaciones de gas natural y envasado. Conexión de artefactos, detección de pérdidas y certificaciones.",
  },
  {
    image: "/images/service-drainage.jpg",
    title: "Pluviales y Cloacales",
    description: "Desagües pluviales y cloacales, destapaciones, mantenimiento de cámaras sépticas y sistemas de drenaje.",
  },
  {
    image: "/images/service-network.jpg",
    title: "Redes de Datos / Wi-Fi",
    description: "Cableado estructurado, instalación de routers, extensores de señal y configuración de redes para hogares y oficinas.",
  },
]

export function Services() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section id="servicios" ref={ref} className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className={`mx-auto max-w-2xl text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Nuestros Servicios
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Soluciones integrales para su hogar o negocio
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Ofrecemos una amplia gama de servicios de instalación y mantenimiento con la mejor calidad y atención personalizada.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`group overflow-hidden hover:shadow-lg transition-all duration-500 border-border/50 hover:border-primary/30 p-0 ${
                isVisible 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: isVisible ? `${index * 100}ms` : "0ms" }}
            >
              {/* Service image */}
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-colors duration-300" />
              </div>
              <CardHeader className="pt-5">
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional CTA */}
        <div className={`mt-16 text-center transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <p className="text-muted-foreground mb-4">
            ¿No encuentra el servicio que necesita? Contáctenos para consultar.
          </p>
          <a
            href="#contacto"
            className="inline-flex items-center text-primary font-medium hover:underline"
          >
            Ir al formulario de contacto →
          </a>
        </div>
      </div>
    </section>
  )
}
