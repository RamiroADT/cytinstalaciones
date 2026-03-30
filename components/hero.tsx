import { Button } from "@/components/ui/button"
import { Phone, ArrowRight, Shield, Clock, Award } from "lucide-react"

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-primary py-20 lg:py-32">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-2 text-sm font-medium text-primary-foreground mb-6">
            <Shield className="h-4 w-4" />
            Más de 15 años de experiencia
          </span>

          <h1 className="text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl text-balance">
            Servicios Integrales de Instalaciones en La Plata
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
            Soluciones profesionales en electricidad, cámaras de seguridad, agua, gas, cloacales y redes de datos. 
            Atención personalizada para hogares y comercios.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" variant="secondary" className="w-full sm:w-auto text-base" asChild>
              <a href="#contacto">
                Solicitar presupuesto
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-base bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground" asChild>
              <a href="tel:+542215378968">
                <Phone className="mr-2 h-5 w-5" />
                221-5378968
              </a>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-primary-foreground/20">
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
