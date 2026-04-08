/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  TrendingUp, 
  Zap, 
  ChevronRight, 
  CheckCircle2, 
  ArrowRight,
  BarChart3,
  Users,
  Layers,
  Phone
} from "lucide-react";

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const mobileSlides = [
    "https://artiq.com.co/wp-content/uploads/2026/04/Maquina-granizadora-2-3-tanques.webp",
    "https://artiq.com.co/wp-content/uploads/2026/04/maquina-hielo-190-kg.webp",
    "https://artiq.com.co/wp-content/uploads/2026/04/dispensador-bebidas.webp"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % mobileSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-artiq-light/20">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-center">
          <a href="https://artiq.com.co/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <img 
              src="https://artiq.com.co/wp-content/uploads/2026/04/artiq-logo.webp" 
              alt="Artiq Logo" 
              className="h-10 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-72 pb-32 px-4 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          {/* Mobile Background Slider */}
          <div className="absolute inset-0 md:hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentSlide}
                src={mobileSlides[currentSlide]}
                alt={`Maquinaria Artiq Móvil ${currentSlide + 1}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: currentSlide === 0 ? 0.35 : 0.55 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
          </div>
          {/* Desktop Background */}
          <img 
            src="https://artiq.com.co/wp-content/uploads/2026/04/Mostratio-maquinas.webp" 
            alt="Maquinaria Artiq Escritorio" 
            className="w-full h-full object-cover object-center opacity-35 hidden md:block"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/20 to-white" />
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-artiq-light text-artiq-teal text-xs font-black uppercase tracking-widest mb-6 border border-artiq-primary/20"
          >
            <Zap size={14} />
            Nueva Oportunidad de Negocio
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="title-style text-artiq-deep leading-[1.1] mb-6"
          >
            ¿Listo para hacer tu <span className="gradient-text">negocio más rentable?</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="text-xl md:text-2xl text-slate-600 max-w-2xl mx-auto mb-10"
          >
            Convierte tu negocio en una fuente constante de ingresos con soluciones inteligentes de refrigeración.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <img 
                  key={i}
                  src={`https://picsum.photos/seed/user${i}/100/100`} 
                  alt="User" 
                  className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <p className="text-sm text-artiq-teal font-medium">
              Únete a los <span className="text-artiq-primary font-black">+500 emprendedores</span> que están transformando su negocio
            </p>
          </motion.div>
        </div>
      </header>

      {/* Section 2: Un sistema completo */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="title-style text-artiq-dark mb-4">
              Un sistema completo para vender más
            </h2>
            <p className="text-lg text-artiq-teal/70 max-w-2xl mx-auto">
              Con Emprende con Artiq puedes construir una oferta que se adapta a tu negocio.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Granizadoras */}
            <motion.div 
              {...fadeIn}
              transition={{ delay: 0.1 }}
              className="group p-8 rounded-3xl bg-artiq-light/20 border border-artiq-light hover:border-artiq-primary/30 transition-all hover:shadow-2xl hover:shadow-artiq-primary/5"
            >
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg border border-artiq-light overflow-hidden">
                <img 
                  src="https://artiq.com.co/wp-content/uploads/2026/04/granizadora-2t.webp" 
                  alt="Granizadora" 
                  className="w-full h-full object-contain p-2"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="title-style mb-3 text-artiq-dark">Granizadoras</h3>
              <p className="text-artiq-teal/80 leading-relaxed">
                Transforma mezclas simples en una experiencia refrescante. Con la tecnología de Artiq, obtienes una textura de nieve perfecta en tiempo récord. Su sistema de uno, dos y tres tanques te permite diversificar tu oferta y maximizar tus ingresos con productos de alto margen de ganancia.
              </p>
              <a 
                href="https://artiq.com.co/categoria/granizadoras/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center text-artiq-primary font-black text-sm tracking-wider hover:gap-2 transition-all"
              >
                Ver productos <ChevronRight size={16} />
              </a>
            </motion.div>

            {/* Dispensadores */}
            <motion.div 
              {...fadeIn}
              transition={{ delay: 0.2 }}
              className="group p-8 rounded-3xl bg-artiq-light/20 border border-artiq-light hover:border-artiq-teal/30 transition-all hover:shadow-2xl hover:shadow-artiq-teal/5"
            >
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg border border-artiq-light overflow-hidden">
                <img 
                  src="https://artiq.com.co/wp-content/uploads/2026/04/dispensadora2T-frontal.webp" 
                  alt="Dispensador" 
                  className="w-full h-full object-contain p-2"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="title-style mb-3 text-artiq-dark">Dispensadores</h3>
              <p className="text-artiq-teal/80 leading-relaxed">
                El aliado perfecto para negocios de alta rotación. Nuestros dispensadores están diseñados para mantener la temperatura ideal con un consumo energético mínimo. Son fáciles de limpiar y visualmente atractivos.
              </p>
              <a 
                href="https://artiq.com.co/categoria/dispensadores-de-bebidas/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center text-artiq-teal font-black text-sm tracking-wider hover:gap-2 transition-all"
              >
                Ver productos <ChevronRight size={16} />
              </a>
            </motion.div>

            {/* Hieleras */}
            <motion.div 
              {...fadeIn}
              transition={{ delay: 0.3 }}
              className="group p-8 rounded-3xl bg-artiq-light/20 border border-artiq-light hover:border-artiq-dark/30 transition-all hover:shadow-2xl hover:shadow-artiq-dark/5"
            >
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg border border-artiq-light overflow-hidden">
                <img 
                  src="https://artiq.com.co/wp-content/uploads/2026/04/Maquina-hielo45kg-1.webp" 
                  alt="Máquina de hielo" 
                  className="w-full h-full object-contain p-2"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="title-style mb-3 text-artiq-dark">Máquinas de hielo</h3>
              <p className="text-artiq-teal/80 leading-relaxed">
                Nuestras máquinas fabrican hielo cristalino de alta densidad, conservando mejor el sabor de las bebidas. Robustas, automáticas y listas para trabajar 24/7 al ritmo de tu crecimiento.
              </p>
              <a 
                href="https://artiq.com.co/categoria/maquinas-de-hielo/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center text-artiq-dark font-black text-sm tracking-wider hover:gap-2 transition-all"
              >
                Ver productos <ChevronRight size={16} />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 3: Beneficios */}
      <section className="py-24 bg-artiq-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#BFE6FF_1px,transparent_1px)] [background-size:40px_40px]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <h2 className="title-style mb-8">
                Más productos, más ventas, <span className="text-artiq-primary">más rentabilidad</span>
              </h2>
              <p className="text-xl text-artiq-light/60 mb-10">
                Cuando integras estas soluciones en tu negocio, no solo vendes más, transformas la dinámica de compra de tus clientes.
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: <BarChart3 className="text-artiq-primary" />, text: "Aumentas el ticket promedio de compra" },
                  { icon: <TrendingUp className="text-artiq-light" />, text: "Diversificas tus fuentes de ingresos" },
                  { icon: <Users className="text-artiq-primary" />, text: "Mejoras significativamente la experiencia del cliente" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                    <div className="flex-shrink-0">{item.icon}</div>
                    <span className="text-lg font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              {...fadeIn}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                <img 
                  src="https://artiq.com.co/wp-content/uploads/2026/04/carrusel-3-equipo-1.webp" 
                  alt="Equipo Artiq" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-artiq-primary p-6 rounded-2xl shadow-xl">
                <p className="text-3xl font-black mb-1">100%</p>
                <p className="text-xs font-bold uppercase tracking-widest opacity-80">Enfoque en Resultados</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 4: Scalability */}
      <section className="py-24 bg-artiq-light/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-20">
            <motion.h2 {...fadeIn} className="title-style mb-6 text-artiq-dark">
              No vendes una bebida… <span className="text-artiq-primary">vendes opciones.</span>
            </motion.h2>
            <motion.p {...fadeIn} transition={{ delay: 0.1 }} className="text-xl text-artiq-teal/70">
              Necesitas empezar bien. Puedes comenzar con una sola máquina… y crecer a medida que tu negocio lo permita.
            </motion.p>
          </div>

          <div className="relative">
            {/* Connection Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-artiq-light -translate-y-1/2 z-0" />
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {[
                { step: "01", title: "Granizadora", desc: "Empiezas con una granizadora para atraer." },
                { step: "02", title: "Dispensadores", desc: "Agregas dispensadores para variedad." },
                { step: "03", title: "Hielo", desc: "Incorporas hielo para complementar." },
                { step: "04", title: "Sistema", desc: "Construyes un sistema completo." }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  {...fadeIn}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white p-8 rounded-3xl border border-artiq-light shadow-sm text-center hover:border-artiq-primary transition-colors"
                >
                  <div className="w-10 h-10 bg-artiq-dark text-white rounded-full flex items-center justify-center font-black mx-auto mb-6 shadow-lg shadow-artiq-dark/20">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-black text-artiq-dark mb-3">{item.title}</h3>
                  <p className="text-artiq-teal/60 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div {...fadeIn} className="mt-16 text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-artiq-light shadow-sm">
              <Layers className="text-artiq-primary" size={20} />
              <span className="font-black text-artiq-teal text-sm uppercase tracking-wider">Artiq te da la posibilidad de escalar</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 5: Strategy */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-br from-artiq-dark to-artiq-deep rounded-[3rem] p-8 md:p-16 text-white overflow-hidden relative border border-white/5 shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-artiq-primary/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
              <motion.div {...fadeIn} className="flex flex-col items-center lg:items-start text-center lg:text-left">
                <h2 className="title-style mb-6 leading-tight">
                  Tu negocio puede vender más… solo necesitas la estrategia correcta
                </h2>
                <div className="flex flex-col lg:flex-row items-center lg:items-center gap-3 text-xl md:text-2xl font-black mb-8 w-full lg:w-auto">
                  <span className="px-4 py-2 bg-artiq-primary/20 rounded-xl border border-artiq-primary/30 text-artiq-light">Granizados</span>
                  <span className="text-white/40">+</span>
                  <span className="px-4 py-2 bg-artiq-teal/20 rounded-xl border border-artiq-teal/30 text-artiq-light">Bebidas</span>
                  <span className="text-white/40">+</span>
                  <span className="px-4 py-2 bg-white/10 rounded-xl border border-white/20 text-artiq-light">Hielo</span>
                </div>
                
                <div className="space-y-4 w-full flex flex-col items-center lg:items-start">
                  {[
                    "Más ventas garantizadas",
                    "Más clientes recurrentes",
                    "Más ingresos"
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 w-full max-w-[280px] lg:max-w-none">
                      <CheckCircle2 className="text-artiq-primary shrink-0" size={24} />
                      <span className="text-lg md:text-xl font-medium text-white/90 text-left">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div 
                {...fadeIn}
                className="flex flex-col items-center justify-center bg-white/5 backdrop-blur-xl p-8 md:p-12 rounded-[2rem] border border-white/10 shadow-inner text-center"
              >
                <h3 className="title-style mb-8 text-white text-2xl md:text-3xl">¿Listo para empezar?</h3>
                <p className="text-white/60 mb-10 text-lg">
                  Nuestro equipo de expertos está listo para asesorarte en tu nuevo emprendimiento.
                </p>
                <a 
                  href="https://wa.me/+573225837624?text=Hola,+quiero+emprender+con+artiq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full max-w-sm bg-artiq-primary hover:bg-artiq-primary/80 text-white font-black py-6 px-6 rounded-2xl transition-all flex items-center justify-center gap-3 group shadow-xl shadow-artiq-primary/30 text-lg uppercase tracking-wider"
                >
                  <Phone size={24} className="group-hover:rotate-12 transition-transform" />
                  Hablar con un asesor
                  <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-artiq-light/30">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
          <a href="https://artiq.com.co/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <img 
              src="https://artiq.com.co/wp-content/uploads/2026/04/artiq-logo.webp" 
              alt="Artiq Logo" 
              className="h-8 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </a>
          
          <div className="flex items-center gap-8 text-sm font-bold text-artiq-teal/50">
            <a href="https://artiq.com.co/politica-devoluciones-garantias/" target="_blank" rel="noopener noreferrer" className="hover:text-artiq-primary transition-colors">Términos</a>
            <a href="https://artiq.com.co/politica-privacidad/" target="_blank" rel="noopener noreferrer" className="hover:text-artiq-primary transition-colors">Privacidad</a>
            <a href="https://artiq.com.co/contactanos/" target="_blank" rel="noopener noreferrer" className="hover:text-artiq-primary transition-colors">Contacto</a>
          </div>

          <p className="text-sm text-artiq-teal/30 font-medium">
            © 2026 Emprende con Artiq. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
