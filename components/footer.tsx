import Link from "next/link";
import {
  Facebook,
  Instagram,
  Phone,
  Mail,
  MapPin,
  PhoneForwarded,
} from "lucide-react";

export function Footer() {
  return (
    // Alteração principal: trocamos 'text-secondary-foreground' por 'text-white'
    <footer className="bg-secondary text-amber-100 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Column 1: About */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">Rancho AFG</h3>
            {/* Removido o 'opacity-90' para o texto ficar branco puro */}
            <p className="text-sm leading-relaxed">
              Conectando pessoas à natureza através da equitação. Oferecemos
              aulas para todos os níveis em um ambiente seguro e acolhedor.
            </p>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <a
                  href="https://www.google.com/maps?q=Bonsucesso,+Saquarema+-+RJ,+28990-000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:underline"
                >
                  Bonsucesso, Saquarema - RJ, 28990-000
                  <br />
                  Saquarema - RJ
                </a>
              </div>
              <div className="flex items-center gap-2">
                <PhoneForwarded className="w-5 h-5 flex-shrink-0" />
                {/* Removido o 'opacity-90' */}
                <a
                  href="tel:+5522992634938"
                  className="text-sm hover:underline"
                >
                  <p className="text-sm">(22) 99263-4938</p>
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 flex-shrink-0" />
                {/* Removido o 'opacity-90' */}
                <p className="text-sm">guiguifonfon@ranchoafg.com.br</p>
              </div>

              <div className="flex gap-4 pt-2">
                <Link
                  href="https://www.instagram.com/ranchoafg/?hl=en"
                  target="_blank"
                  className="hover:text-accent transition-colors"
                >
                  <Instagram className="w-6 h-6" />
                </Link>

                <Link
                  href="https://api.whatsapp.com/send?phone=5522992634938&text=Olá!%20Gostaria%20de%20saber%20mais%20informações%20sobre%20as%20aulas%20do%20rancho!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors hover:cursor-pointer"
                >
                  <Phone className="w-6 h-6" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-6 text-center">
          {" "}
          <p className="text-sm">
            © {new Date().getFullYear()} Rancho AFG. Todos os direitos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
