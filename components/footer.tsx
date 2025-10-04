import Link from "next/link"
import { Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Column 1: About */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">Rancho AFG</h3>
            <p className="text-sm leading-relaxed opacity-90">
              Conectando pessoas à natureza através da equitação. Oferecemos aulas para todos os níveis em um ambiente
              seguro e acolhedor.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Navegação</h4>
            <nav className="flex flex-col gap-2">
              <Link href="#aulas" className="text-sm opacity-90 hover:opacity-100 transition-opacity">
                Nossas Aulas
              </Link>
              <Link href="#instrutores" className="text-sm opacity-90 hover:opacity-100 transition-opacity">
                Instrutores
              </Link>
              <Link href="#rancho" className="text-sm opacity-90 hover:opacity-100 transition-opacity">
                O Rancho
              </Link>
              <Link href="#contato" className="text-sm opacity-90 hover:opacity-100 transition-opacity">
                Contato
              </Link>
            </nav>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <p className="text-sm opacity-90">
                  Estrada do Campo, Km 12
                  <br />
                  São Paulo, SP
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm opacity-90">(11) 98765-4321</p>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm opacity-90">contato@ranchoafg.com.br</p>
              </div>

              <div className="flex gap-4 pt-2">
                <Link href="#" className="hover:text-accent transition-colors">
                  <Instagram className="w-6 h-6" />
                </Link>
                <Link href="#" className="hover:text-accent transition-colors">
                  <Facebook className="w-6 h-6" />
                </Link>
                <Link href="#" className="hover:text-accent transition-colors">
                  <Phone className="w-6 h-6" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 pt-6 text-center">
          <p className="text-sm opacity-75">© {new Date().getFullYear()} Rancho AFG. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
