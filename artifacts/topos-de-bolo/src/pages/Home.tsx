import { motion } from 'framer-motion';
import { 
  Check, 
  ShieldCheck, 
  Star, 
  LightbulbOff, 
  Clock, 
  Timer, 
  Layers, 
  TrendingUp, 
  Wallet 
} from 'lucide-react';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';

// Assets
import heroMockup from '@assets/generated_images/hero-mockup.jpg';
import avatar1 from '@assets/generated_images/avatar-1.jpg';
import avatar2 from '@assets/generated_images/avatar-2.jpg';
import avatar3 from '@assets/generated_images/avatar-3.jpg';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const painPoints = [
  { icon: LightbulbOff, text: "Fica sem ideias para novos temas" },
  { icon: Clock, text: "Demora horas criando um topo" },
  { icon: Timer, text: "Os clientes querem tudo para ontem" },
  { icon: Layers, text: "Precisa aumentar seu catálogo" },
  { icon: TrendingUp, text: "Quer vender mais sem trabalhar mais" },
  { icon: Wallet, text: "Comprar artes separadas sai caro" }
];

const benefits = [
  "+1000 Topos de Bolo",
  "Diversos temas infantis",
  "Temas femininos",
  "Temas masculinos",
  "Arquivos em alta resolução",
  "Impressão ilimitada",
  "Atualizações",
  "Download imediato"
];

const testimonials = [
  {
    quote: "Em poucos dias já consegui vender vários kits. Valeu muito a pena.",
    name: "Mariana S.",
    role: "Decoradora de Festas",
    avatar: avatar1
  },
  {
    quote: "Os arquivos são lindos e muito fáceis de imprimir. Recomendo demais!",
    name: "Camila R.",
    role: "Confeiteira",
    avatar: avatar2
  },
  {
    quote: "Meu catálogo ficou enorme depois desse pacote. Minhas clientes adoraram.",
    name: "Beatriz M.",
    role: "Loja de Festas",
    avatar: avatar3
  }
];

const faqs = [
  { q: "Como recebo o material?", a: "Após a confirmação do pagamento, você recebe um link de download imediato por e-mail." },
  { q: "Posso imprimir quantas vezes quiser?", a: "Sim! Você pode imprimir os arquivos quantas vezes quiser, sem limitação." },
  { q: "Os arquivos possuem boa qualidade?", a: "Todos os arquivos são em alta resolução (300 DPI), prontos para impressão profissional." },
  { q: "Funciona em qualquer impressora?", a: "Sim, os arquivos funcionam em qualquer impressora doméstica ou gráfica." },
  { q: "Recebo imediatamente?", a: "Sim! O acesso é imediato após a confirmação do pagamento." }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-pink-100 selection:text-pink-900 overflow-x-hidden">
      
      {/* 1. ANNOUNCEMENT BAR */}
      <div className="sticky top-0 z-50 w-full bg-gradient-to-r from-[#EC4899] to-[#7C3AED] py-2 px-4 text-center text-white text-sm font-medium shadow-md">
        🎀 Oferta por tempo limitado — Garanta agora com desconto especial!
      </div>

      {/* 2. HERO SECTION */}
      <section className="pt-16 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          <motion.h1
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            style={{ lineHeight: 1.05, letterSpacing: '-2px', marginBottom: '24px' }}
            className="mx-auto text-center font-extrabold overflow-hidden"
          >
            {/* Line 1 */}
            <span
              className="block md:whitespace-nowrap"
              style={{ fontSize: 'clamp(22px, 5.8vw, 58px)' }}
            >
              <span style={{
                background: 'linear-gradient(to right, #EC4899, #7C3AED)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>+1000</span>
              {' '}
              <span style={{ color: '#7C3AED' }}>Topos de Bolo</span>
            </span>
            {/* Line 2 */}
            <span
              className="block md:whitespace-nowrap"
              style={{ fontSize: 'clamp(22px, 5.8vw, 58px)' }}
            >
              <span style={{ color: '#1F2937' }}>Prontos para </span>
              <span style={{ color: '#EC4899' }}>faturar muito</span>
            </span>
          </motion.h1>
          <motion.p 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Economize tempo, surpreenda seus clientes e tenha centenas de modelos prontos para imprimir em alta qualidade.
          </motion.p>
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="relative rounded-2xl md:rounded-[2rem] overflow-hidden shadow-[0_20px_50px_-12px_rgba(236,72,153,0.3)] mb-12 aspect-[4/3] md:aspect-[21/9] max-w-5xl mx-auto border-[8px] border-white">
            <img src={heroMockup} alt="Mockup de Topos de Bolo" className="w-full h-full object-cover" />
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-[#EC4899] to-[#7C3AED] hover:brightness-110 transition-all rounded-full px-8 py-7 md:px-12 md:py-8 text-lg font-bold text-white shadow-[0_10px_25px_-5px_rgba(236,72,153,0.4)] hover:scale-[1.02] border-0">
              QUERO GARANTIR MEU ACESSO →
            </Button>
          </motion.div>
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="mt-8 flex flex-col md:flex-row flex-wrap justify-center items-center gap-4 md:gap-8 text-sm font-medium text-gray-600">
            <motion.div variants={fadeInUp} className="flex items-center gap-1.5"><Check className="w-5 h-5 text-[#EC4899]" /> Acesso imediato</motion.div>
            <motion.div variants={fadeInUp} className="flex items-center gap-1.5"><Check className="w-5 h-5 text-[#EC4899]" /> Download automático</motion.div>
            <motion.div variants={fadeInUp} className="flex items-center gap-1.5"><Check className="w-5 h-5 text-[#EC4899]" /> Arquivos em alta qualidade</motion.div>
            <motion.div variants={fadeInUp} className="flex items-center gap-1.5"><Check className="w-5 h-5 text-[#EC4899]" /> Impressão ilimitada</motion.div>
          </motion.div>
        </div>
      </section>

      {/* 3. PAIN POINTS SECTION */}
      <section className="py-24 bg-[#FAFAFA] px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Você também passa por isso?</h2>
          </motion.div>
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {painPoints.map((point, i) => (
              <motion.div key={i} variants={fadeInUp} className="bg-white p-6 rounded-[1.25rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(236,72,153,0.1)] transition-all duration-300 hover:scale-[1.03] flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-pink-50 flex items-center justify-center flex-shrink-0 text-[#EC4899]">
                  <point.icon className="w-6 h-6" />
                </div>
                <p className="text-gray-700 font-medium">{point.text}</p>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <div className="rounded-[2rem] bg-gradient-to-r from-[#C084FC] to-[#EC4899] p-10 md:p-12 text-center shadow-lg relative overflow-hidden">
              <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
              <h3 className="text-2xl md:text-4xl font-bold text-white relative z-10 tracking-tight">Foi pensando nisso que criamos o Kit com +1000 Topos de Bolo.</h3>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. BENEFITS SECTION */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Veja tudo que você recebe</h2>
          <p className="text-lg text-gray-600">Mais de 1000 modelos profissionais prontos para imprimir.</p>
        </motion.div>

        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, i) => (
            <motion.div key={i} variants={fadeInUp} className="bg-white p-6 rounded-[1.25rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(124,58,237,0.1)] transition-all duration-300 hover:scale-[1.03] flex flex-col items-center text-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FCE7F3] to-[#E9D5FF] flex items-center justify-center mb-2">
                <Check className="w-6 h-6 text-[#7C3AED]" />
              </div>
              <p className="text-gray-800 font-semibold">{benefit}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 5. PRICING / PLANS SECTION */}
      <section className="py-24 bg-[#FAFAFA] px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Escolha seu plano</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center max-w-4xl mx-auto">
            {/* Card 1 - Essencial */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="bg-white rounded-[2rem] p-8 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.06)] h-fit">
              <h3 className="text-xl font-bold text-gray-900 mb-2">KIT ESSENCIAL</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">R$ 9,90</span>
                <p className="text-sm text-gray-500 mt-1">Pagamento único</p>
              </div>
              <ul className="space-y-4 mb-8">
                {["+100 Topos de Bolo", "Arquivos prontos", "Alta resolução", "Impressão ilimitada"].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <Check className="w-5 h-5 text-[#EC4899] shrink-0" /> {feat}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full py-6 text-lg font-bold rounded-full border-2 border-gray-200 text-gray-700 hover:bg-gray-50 transition-all hover:scale-[1.02]">
                COMPRAR AGORA
              </Button>
            </motion.div>

            {/* Card 2 - Premium */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="relative p-[3px] rounded-[2rem] bg-gradient-to-b from-[#EC4899] to-[#7C3AED] shadow-[0_0_40px_rgba(124,58,237,0.3)] md:scale-105 z-10">
              <div className="absolute -top-5 left-0 right-0 flex justify-center">
                <span className="bg-gradient-to-r from-[#EC4899] to-[#7C3AED] text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg tracking-wider">
                  MAIS ESCOLHIDO
                </span>
              </div>
              <div className="bg-white rounded-[calc(2rem-3px)] p-8 md:p-10 h-full">
                <h3 className="text-xl font-bold text-[#7C3AED] mb-2">KIT PREMIUM</h3>
                <div className="mb-6">
                  <span className="text-5xl font-bold text-gray-900">R$ 17,90</span>
                  <p className="text-sm text-gray-500 mt-1">Pagamento único</p>
                </div>
                <ul className="space-y-4 mb-8">
                  {["+1000 Topos de Bolo", "Todos os temas", "Atualizações", "Alta resolução", "Impressão ilimitada", "Novos modelos exclusivos"].map((feat, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-800 font-medium">
                      <Check className="w-5 h-5 text-[#7C3AED] shrink-0" /> {feat}
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-gradient-to-r from-[#EC4899] to-[#7C3AED] hover:brightness-110 transition-all py-7 text-lg font-bold text-white rounded-full shadow-[0_8px_20px_-5px_rgba(124,58,237,0.5)] hover:scale-[1.02] border-0">
                  COMPRAR AGORA
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
          <div className="inline-flex items-center justify-center gap-2 bg-yellow-50 text-yellow-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
            +2.500 clientes satisfeitos <span className="text-yellow-400 mx-1">•</span> ★★★★★ 4.9
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">O que nossas clientes dizem</h2>
        </motion.div>

        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, i) => (
            <motion.div key={i} variants={fadeInUp} className="bg-white p-8 rounded-[1.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(236,72,153,0.08)] transition-all duration-300 hover:scale-[1.02] border border-gray-50 flex flex-col justify-between">
              <div>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 italic text-lg leading-relaxed mb-8">"{test.quote}"</p>
              </div>
              <div className="flex items-center gap-4">
                <img src={test.avatar} alt={test.name} className="w-14 h-14 rounded-full object-cover shadow-sm border-2 border-pink-50" />
                <div>
                  <h4 className="font-bold text-gray-900 flex items-center gap-1.5">
                    {test.name} 
                    <div className="bg-green-100 text-green-700 p-0.5 rounded-full" title="Verificado">
                      <Check className="w-3 h-3" />
                    </div>
                  </h4>
                  <p className="text-sm text-gray-500">{test.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 7. GUARANTEE SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
          className="max-w-4xl mx-auto bg-gradient-to-br from-[#FCE7F3]/50 to-white p-10 md:p-16 rounded-[2rem] shadow-[0_8px_40px_rgb(0,0,0,0.05)] border border-pink-50 text-center">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-[#EC4899] to-[#7C3AED] rounded-full flex items-center justify-center mb-8 shadow-lg">
            <ShieldCheck className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Garantia de 7 Dias</h2>
          <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Se por qualquer motivo você não gostar do material, devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia.
          </p>
          <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-[#EC4899] to-[#7C3AED] hover:brightness-110 transition-all rounded-full px-8 py-7 md:px-10 md:py-8 text-lg font-bold text-white shadow-[0_10px_25px_-5px_rgba(236,72,153,0.4)] hover:scale-[1.02] border-0">
            QUERO GARANTIR MEU ACESSO →
          </Button>
        </motion.div>
      </section>

      {/* 8. FAQ SECTION */}
      <section className="py-24 bg-[#FAFAFA] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Perguntas Frequentes</h2>
          </motion.div>
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <Accordion type="single" collapsible className="w-full bg-white rounded-[1.5rem] p-4 md:p-6 shadow-sm">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-b border-gray-100 last:border-0 px-2 md:px-4">
                  <AccordionTrigger className="text-left font-semibold text-gray-800 py-5 hover:text-[#EC4899] hover:no-underline transition-colors text-[16px] md:text-lg">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 pb-5 leading-relaxed text-base">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="bg-white py-12 border-t border-gray-100 px-4 text-center">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl font-bold bg-gradient-to-r from-[#EC4899] to-[#7C3AED] bg-clip-text text-transparent mb-6 inline-block">
            Topos de Bolo Premium
          </h2>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500 mb-8 font-medium">
            <a href="#" className="hover:text-[#EC4899] transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-[#EC4899] transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-[#EC4899] transition-colors">Contato</a>
          </div>
          <p className="text-sm text-gray-400">
            &copy; 2025 Topos de Bolo Premium. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
