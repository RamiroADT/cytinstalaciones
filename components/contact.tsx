"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, Clock, MapPin, User, MessageCircle } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  })
  const { ref, isVisible } = useScrollAnimation(0.1)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    // Build WhatsApp message with form data
    const whatsappMessage = `Hola, me comunico desde la web de C & T Instalaciones.

*Datos de contacto:*
- Nombre: ${formData.name}
- Teléfono: ${formData.phone}
${formData.email ? `- Email: ${formData.email}` : ""}

*Servicio requerido:* ${formData.service}

*Descripción del trabajo:*
${formData.message}`

    // Encode message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage)
    const whatsappUrl = `https://wa.me/542215378968?text=${encodedMessage}`
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section id="contacto" ref={ref} className="py-20 lg:py-28 bg-muted/50">
      <div className={`container mx-auto px-4 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <div className="mx-auto max-w-2xl text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Contacto
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Solicite su presupuesto sin compromiso
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Complete el formulario y envíenos su consulta directamente por WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-6">
            <Card className={`border-border/50 transition-all duration-500 delay-100 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <User className="h-5 w-5 text-primary" />
                  Responsable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-semibold text-foreground">Carlos Alberto Calegari</p>
                <p className="text-muted-foreground">Técnico especializado en instalaciones</p>
              </CardContent>
            </Card>

            <Card className={`border-border/50 transition-all duration-500 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary" />
                  Teléfono
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <a 
                    href="tel:+542215378968" 
                    className="block text-lg font-semibold text-primary hover:underline"
                  >
                    221-537-8968
                  </a>
                  <a 
                    href="tel:+542215378968" 
                    className="block text-lg font-semibold text-primary hover:underline"
                  >
                    221-5378968
                  </a>
                  <a 
                    href="tel:+542216126943" 
                    className="block text-lg font-semibold text-primary hover:underline"
                  >
                    221-612-6943
                  </a>
                </div>
                <p className="text-muted-foreground">WhatsApp disponible</p>
              </CardContent>
            </Card>

            <Card className={`border-border/50 transition-all duration-500 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-primary" />
                  Email
                </CardTitle>
              </CardHeader>
              <CardContent>
                <a 
                  href="mailto:carlos_calegari83@hotmail.com" 
                  className="text-lg font-semibold text-primary hover:underline break-all"
                >
                  carlos_calegari83@hotmail.com
                </a>
              </CardContent>
            </Card>

            <Card className={`border-border/50 transition-all duration-500 delay-400 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary" />
                  Horario de atención
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-semibold text-foreground">08:00 a 20:00 hs</p>
                <p className="text-muted-foreground">Lunes a Domingo</p>
              </CardContent>
            </Card>

            <Card className={`border-border/50 transition-all duration-500 delay-500 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  Zona de cobertura
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-semibold text-foreground">La Plata y alrededores</p>
                <p className="text-muted-foreground">City Bell, Gonnet, Los Hornos, Tolosa, entre otras</p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className={`border-border/50 h-fit transition-all duration-500 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            <CardHeader>
              <CardTitle>Envíenos un mensaje por WhatsApp</CardTitle>
              <CardDescription>
                Complete el formulario y al enviar se abrirá WhatsApp con su mensaje listo.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-foreground">
                    Nombre completo
                  </label>
                  <Input 
                    id="name" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ingrese su nombre" 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-foreground">
                    Teléfono
                  </label>
                  <Input 
                    id="phone" 
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Ej: 221-1234567" 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">
                    Email (opcional)
                  </label>
                  <Input 
                    id="email" 
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="su@email.com" 
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="service" className="text-sm font-medium text-foreground">
                    Servicio requerido
                  </label>
                  <Input 
                    id="service" 
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    placeholder="Ej: Instalación de cámaras de seguridad" 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground">
                    Descripción del trabajo
                  </label>
                  <Textarea 
                    id="message" 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describa brevemente el trabajo que necesita realizar..."
                    rows={4}
                    required 
                  />
                </div>
                <Button type="submit" className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Enviar por WhatsApp
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
