import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Camera, 
  Monitor, 
  Zap, 
  Droplets, 
  Flame, 
  CloudRain, 
  Wifi 
} from "lucide-react"

const services = [
  {
    icon: Camera,
    title: "Cámaras de Seguridad",
    description: "Instalación profesional de sistemas de videovigilancia para hogares y comercios. Equipos de alta resolución con visión nocturna.",
  },
  {
    icon: Monitor,
    title: "Monitoreo a Distancia",
    description: "Acceso remoto a sus cámaras desde cualquier dispositivo. Configure alertas y visualice en tiempo real desde su celular.",
  },
  {
    icon: Zap,
    title: "Electricidad",
    description: "Instalaciones eléctricas completas, tableros, cableado, iluminación y solución de fallas. Trabajo con normas de seguridad.",
  },
  {
    icon: Droplets,
    title: "Agua",
    description: "Instalación y reparación de cañerías, tanques, bombas, grifería y sistemas de agua fría y caliente.",
  },
  {
    icon: Flame,
    title: "Gas",
    description: "Instalaciones de gas natural y envasado. Conexión de artefactos, detección de pérdidas y certificaciones.",
  },
  {
    icon: CloudRain,
    title: "Pluviales y Cloacales",
    description: "Desagües pluviales y cloacales, destapaciones, mantenimiento de cámaras sépticas y sistemas de drenaje.",
  },
  {
    icon: Wifi,
    title: "Redes de Datos / Wi-Fi",
    description: "Cableado estructurado, instalación de routers, extensores de señal y configuración de redes para hogares y oficinas.",
  },
]

export function Services() {
  return (
    <section id="servicios" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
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
              className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/30"
            >
              <CardHeader>
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <service.icon className="h-7 w-7" />
                </div>
                <CardTitle className="mt-4 text-xl">{service.title}</CardTitle>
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
        <div className="mt-16 text-center">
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
