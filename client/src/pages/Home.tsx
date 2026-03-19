import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Package, MapPin, Clock, CreditCard, ChevronRight, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

// @ts-ignore
import heroImage from "../assets/images/hero-delivery.jpg";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Package className="h-5 w-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-foreground">LevaJa</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#como-funciona" className="text-muted-foreground hover:text-primary transition-colors">Como Funciona</a>
            <a href="#precos" className="text-muted-foreground hover:text-primary transition-colors">Preços</a>
            <a href="#servicos" className="text-muted-foreground hover:text-primary transition-colors">Serviços</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" onClick={() => setLocation('/login')} className="font-medium">
              <LogIn className="w-4 h-4 mr-2" />
              Entrar
            </Button>
            <Button onClick={() => setLocation('/register')} className="font-bold shadow-sm">
              Faça seu pedido
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 top-16 z-40 bg-background border-b animate-in slide-in-from-top-2">
          <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
            <a href="#como-funciona" className="text-lg font-medium py-2 border-b" onClick={() => setIsMenuOpen(false)}>Como Funciona</a>
            <a href="#precos" className="text-lg font-medium py-2 border-b" onClick={() => setIsMenuOpen(false)}>Preços</a>
            <a href="#servicos" className="text-lg font-medium py-2 border-b" onClick={() => setIsMenuOpen(false)}>Serviços</a>
            <div className="flex flex-col gap-3 mt-4">
              <Button variant="outline" onClick={() => setLocation('/login')} className="w-full justify-center">
                Entrar
              </Button>
              <Button onClick={() => setLocation('/register')} className="w-full justify-center">
                Faça seu pedido
              </Button>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-muted/30 pt-16 md:pt-24 pb-32">
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl"
              >
                <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80 mb-6">
                  <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
                  Entregas em toda cidade
                </div>
                <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-foreground mb-6 leading-tight">
                  Sua encomenda,<br/>
                  <span className="text-primary">LevaJa</span> agora.
                </h1>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-lg">
                  Serviço de entregas rápido, seguro e transparente. 
                  Solicite um estafeta em segundos e acompanhe sua entrega.
                  Pagamento facilitado via E-mola, M-pesa ou numerário.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="font-bold text-base h-14 px-8 shadow-md" onClick={() => setLocation('/register')}>
                    Faça seu pedido <ChevronRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button size="lg" variant="outline" className="font-bold text-base h-14 px-8 bg-white" onClick={() => setLocation('/login')}>
                    Acompanhar pedido
                  </Button>
                </div>
                
                <div className="mt-10 flex items-center gap-6 text-sm font-medium text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    Entregas Rápidas
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Rastreamento
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative hidden md:block"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl transform rotate-3 scale-105 -z-10"></div>
                <img 
                  src={heroImage} 
                  alt="Estafeta LevaJa realizando entrega" 
                  className="rounded-3xl shadow-xl border-4 border-white object-cover aspect-[4/3] w-full"
                />
                
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-lg border border-border/50 flex items-center gap-4 animate-bounce" style={{animationDuration: '3s'}}>
                  <div className="bg-green-100 p-3 rounded-full">
                    <Package className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">Pedido Entregue</p>
                    <p className="text-xs text-muted-foreground">Há 2 minutos</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features / Pricing */}
        <section id="precos" className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Preços justos e transparentes</h2>
              <p className="text-lg text-muted-foreground">Calculamos o valor da entrega com base na distância a partir do nosso centro de distribuição.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Pricing Cards */}
              {[
                { title: "Curta Distância", range: "0 a 3 km", price: "50 MT", desc: "Ideal para entregas no bairro ou arredores próximos." },
                { title: "Média Distância", range: "3.1 a 7 km", price: "100 MT", desc: "Para entregas entre diferentes zonas da cidade.", popular: true },
                { title: "Longa Distância", range: "7.1 a 15 km", price: "200 MT", desc: "Cobertura expandida para áreas mais distantes." }
              ].map((tier, i) => (
                <div key={i} className={`relative p-8 rounded-3xl border ${tier.popular ? 'border-primary shadow-lg ring-1 ring-primary/20 bg-primary/5' : 'border-border shadow-sm bg-card'} flex flex-col`}>
                  {tier.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                      Mais Popular
                    </div>
                  )}
                  <h3 className="text-xl font-bold mb-2">{tier.title}</h3>
                  <div className="text-sm font-medium text-primary mb-6">{tier.range}</div>
                  <div className="mb-6 flex items-baseline text-4xl font-extrabold">
                    {tier.price}
                  </div>
                  <p className="text-muted-foreground mb-8 flex-1">{tier.desc}</p>
                  <Button variant={tier.popular ? "default" : "outline"} className="w-full font-bold" onClick={() => setLocation('/register')}>
                    Pedir Agora
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Payment Methods */}
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-10">Facilidade no Pagamento</h2>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center opacity-80 grayscale transition-all hover:grayscale-0">
              <div className="flex items-center gap-3 font-bold text-xl text-red-600 bg-white px-6 py-3 rounded-2xl shadow-sm">
                E-Mola
              </div>
              <div className="flex items-center gap-3 font-bold text-xl text-green-600 bg-white px-6 py-3 rounded-2xl shadow-sm">
                M-Pesa
              </div>
              <div className="flex items-center gap-3 font-bold text-xl text-slate-700 bg-white px-6 py-3 rounded-2xl shadow-sm">
                <CreditCard className="w-6 h-6" /> Numerário
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Package className="h-5 w-5 text-white" />
                </div>
                <span className="font-display font-bold text-xl tracking-tight">LevaJa</span>
              </div>
              <p className="text-muted/80 max-w-sm">
                Serviço de entregas rápido, seguro e confiável. Conectando você ao que você precisa, no menor tempo possível.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white">Links Rápidos</h4>
              <ul className="space-y-2 text-muted/80">
                <li><a href="#" className="hover:text-primary transition-colors">Início</a></li>
                <li><a href="#como-funciona" className="hover:text-primary transition-colors">Como Funciona</a></li>
                <li><a href="#precos" className="hover:text-primary transition-colors">Preços</a></li>
                <li><Link href="/login" className="hover:text-primary transition-colors">Entrar</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white">Contato</h4>
              <ul className="space-y-2 text-muted/80">
                <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Centro de Distribuição</li>
                <li>suporte@levaja.co.mz</li>
                <li>+258 87 147 1171</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-muted/60">
            <p>© {new Date().getFullYear()} LevaJa. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}