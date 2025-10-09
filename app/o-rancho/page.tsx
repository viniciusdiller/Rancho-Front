import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Phone, Mail, Heart, Award, Users } from "lucide-react";
import Link from "next/link";

export default function ORanchoPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center lg:bg-[center_15%] bg-no-repeat"
          style={{
            backgroundImage:
              "url(/GuiGui-FonFonzao.jpg?height=800&width=1600&query=beautiful+horse+ranch+landscape+with+stables)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-gray-100" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 text-balance">
            Bem-vindo ao Rancho AFG
          </h1>
          <p className="text-xl md:text-2xl text-balance max-w-3xl mx-auto">
            Um lugar onde a paixão por cavalos encontra a natureza
          </p>
        </div>
      </section>

      {/* Nossa História */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
              Nossa História
            </h2>
            <div className="prose prose-lg max-w-none text-foreground/80">
              <p className="text-lg leading-relaxed mb-6">
                O Rancho AFG nasceu do sonho de criar um espaço onde pessoas de
                todas as idades pudessem se conectar com a natureza através da
                equitação. Fundado em 2010, nosso rancho se tornou um refúgio
                para amantes de cavalos e para aqueles que buscam uma
                experiência única no campo.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                Localizado em meio a paisagens deslumbrantes, oferecemos um
                ambiente seguro e acolhedor para iniciantes e cavaleiros
                experientes. Nossa equipe de instrutores certificados está
                comprometida em proporcionar aulas de qualidade, sempre
                respeitando o bem-estar dos cavalos e a segurança dos alunos.
              </p>
              <p className="text-lg leading-relaxed">
                Mais do que um rancho, somos uma comunidade que celebra a
                conexão entre humanos e cavalos, promovendo valores como
                respeito, paciência e amor pela natureza.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Nossos Valores */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-12 text-center">
            Nossos Valores
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-primary mb-3">
                Bem-Estar Animal
              </h3>
              <p className="text-foreground/70">
                O cuidado e respeito pelos nossos cavalos é nossa prioridade
                máxima. Cada animal recebe atenção individualizada e carinho
                diário.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-primary mb-3">
                Excelência
              </h3>
              <p className="text-foreground/70">
                Instrutores certificados e métodos de ensino comprovados
                garantem uma experiência de aprendizado segura e eficaz.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-primary mb-3">
                Comunidade
              </h3>
              <p className="text-foreground/70">
                Criamos um ambiente acolhedor onde todos se sentem parte de uma
                grande família apaixonada por cavalos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Informações Práticas */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-12 text-center">
            Informações Práticas
          </h2>
          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Coluna da Esquerda: Card Único de Informação */}
            <div className="bg-muted/30 p-8 rounded-lg">
              {/* Item 1: Localização */}
              <div className="flex items-start gap-4 mb-8">
                <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-xl font-bold text-primary mb-2">
                    Localização
                  </h3>
                  <p className="text-foreground/70">
                    Estrada Rural km 15 <br />
                    São Paulo, SP <br />
                    CEP: 12345-678
                  </p>
                </div>
              </div>

              {/* Item 2: Horário de Funcionamento */}
              <div className="flex items-start gap-4 mb-8">
                <Clock className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-xl font-bold text-primary mb-2">
                    Horário de Funcionamento
                  </h3>
                  <p className="text-foreground/70">
                    Segunda a Sexta: 7h às 10h, 14h às 17h <br />
                    Sábado: Fechado <br />
                    Domingo: Fechado
                  </p>
                </div>
              </div>

              {/* Item 3: Telefone */}
              <div className="flex items-start gap-4 mb-8">
                <Phone className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-xl font-bold text-primary mb-2">
                    Telefone
                  </h3>
                  <p className="text-foreground/70">
                    (22) 99263-4938 <br />
                  </p>
                </div>
              </div>

              {/* Item 4: E-mail */}
              <div className="flex items-start gap-4">
                {" "}
                {/* O último item não precisa de margem em baixo */}
                <Mail className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-xl font-bold text-primary mb-2">
                    E-mail
                  </h3>
                  <p className="text-foreground/70">
                    contato@ranchoafg.com.br <br />
                    aulas@ranchoafg.com.br
                  </p>
                </div>
              </div>
            </div>

            {/* Coluna da Direita: Mapa */}
            <div className="w-full min-h-[400px] lg:min-h-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!4v1759984365092!6m8!1m7!1sXEquBd72IOdp-hSZddvBoA!2m2!1d-22.86731852349392!2d-42.43587695450291!3f287.59568550862826!4f4.835682638057861!5f0.7820865974627469"
                className="w-full h-full border-0 rounded-2xl shadow-md"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Pronto para Começar sua Jornada?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Agende sua primeira aula e descubra a alegria de cavalgar em um
            ambiente seguro e acolhedor.
          </p>
          <Link href="/">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6 hover:cursor-pointer hover:scale-110 transition-all duration-300"
            >
              Agendar Aula Agora
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
