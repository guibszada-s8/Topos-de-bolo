import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ShieldCheck,
  Star,
  LightbulbOff,
  Clock,
  Timer,
  Layers,
  TrendingUp,
  Wallet,
  Sparkles,
  Lock,
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';

// Assets
import heroImage from '@assets/Gemini_Generated_Image_83mhp683mhp683mh_1784129154125.png';
import avatar1 from '@assets/generated_images/avatar-1.jpg';
import avatar2 from '@assets/generated_images/avatar-2.jpg';
import avatar3 from '@assets/generated_images/avatar-3.jpg';

/* ─── animation variants ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const floatAnim = {
  animate: {
    y: [0, -10, 0],
    transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
  },
};

/* ─── data ─── */
const painPoints = [
  { icon: LightbulbOff, text: 'Fica sem ideias para novos temas' },
  { icon: Clock,        text: 'Demora horas criando um topo' },
  { icon: Timer,        text: 'Os clientes querem tudo para ontem' },
  { icon: Layers,       text: 'Precisa aumentar seu catálogo' },
  { icon: TrendingUp,   text: 'Quer vender mais sem trabalhar mais' },
  { icon: Wallet,       text: 'Comprar artes separadas sai caro' },
];

const benefits = [
  '+1000 Topos de Bolo',
  'Diversos temas infantis',
  'Temas femininos',
  'Temas masculinos',
  'Arquivos em alta resolução',
  'Impressão ilimitada',
  'Atualizações',
  'Download imediato',
];

const testimonials = [
  { quote: 'Em poucos dias já consegui vender vários kits. Valeu muito a pena.', name: 'Mariana S.',  role: 'Decoradora de Festas', avatar: avatar1 },
  { quote: 'Os arquivos são lindos e muito fáceis de imprimir. Recomendo demais!',  name: 'Camila R.', role: 'Confeiteira',           avatar: avatar2 },
  { quote: 'Meu catálogo ficou enorme depois desse pacote. Minhas clientes adoraram.', name: 'Beatriz M.', role: 'Loja de Festas',    avatar: avatar3 },
];

const faqs = [
  { q: 'Como recebo o material?',               a: 'Após a confirmação do pagamento, você recebe um link de download imediato por e-mail.' },
  { q: 'Posso imprimir quantas vezes quiser?',  a: 'Sim! Você pode imprimir os arquivos quantas vezes quiser, sem limitação.' },
  { q: 'Os arquivos possuem boa qualidade?',    a: 'Todos os arquivos são em alta resolução (300 DPI), prontos para impressão profissional.' },
  { q: 'Funciona em qualquer impressora?',      a: 'Sim, os arquivos funcionam em qualquer impressora doméstica ou gráfica.' },
  { q: 'Recebo imediatamente?',                 a: 'Sim! O acesso é imediato após a confirmação do pagamento.' },
];

/* ─── decorative sparkles around the hero image ─── */
const Deco = () => (
  <div className="pointer-events-none absolute inset-0" aria-hidden>
    {/* corner stars */}
    <span className="absolute top-2 right-4 text-pink-400 opacity-70 text-xl">✦</span>
    <span className="absolute bottom-6 left-3 text-purple-400 opacity-60 text-lg">✦</span>
    <span className="absolute top-10 left-6 text-pink-300 opacity-50 text-base">★</span>
    <span className="absolute bottom-10 right-6 text-purple-300 opacity-55 text-base">★</span>
    {/* tiny dots */}
    <span className="absolute top-1/3 right-1 w-2 h-2 rounded-full bg-pink-300 opacity-50" />
    <span className="absolute top-2/3 left-1 w-2 h-2 rounded-full bg-purple-300 opacity-50" />
    <span className="absolute top-1/4 left-1/4 w-1.5 h-1.5 rounded-full bg-pink-400 opacity-40" />
    {/* confetti rectangles */}
    <span className="absolute top-[15%] right-[8%] w-2 h-5 rounded-full bg-purple-300 opacity-40 rotate-12" />
    <span className="absolute bottom-[20%] left-[6%] w-2 h-5 rounded-full bg-pink-300 opacity-40 -rotate-12" />
    <span className="absolute bottom-[35%] right-[5%] w-1.5 h-4 rounded-full bg-yellow-300 opacity-35 rotate-45" />
    {/* glow circles */}
    <span className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-pink-400 opacity-[0.08] blur-2xl" />
    <span className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-purple-400 opacity-[0.10] blur-2xl" />
  </div>
);

/* ─── gradient CTA button ─── */
function GradientBtn({ children, onClick, className = '' }: { children: React.ReactNode; onClick?: () => void; className?: string }) {
  return (
    <button
      onClick={onClick}
      className={`w-full bg-gradient-to-r from-[#EC4899] to-[#7C3AED] text-white font-bold rounded-full shadow-[0_8px_24px_-6px_rgba(236,72,153,0.45)] hover:brightness-110 hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 ${className}`}
    >
      {children}
    </button>
  );
}

export default function Home() {
  /* sticky mobile CTA logic */
  const ofertaRef = useRef<HTMLElement>(null);
  const [showFixedCta, setShowFixedCta] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    // delay showing so it doesn't flash immediately on load
    timeout = setTimeout(() => setShowFixedCta(true), 1800);

    const obs = new IntersectionObserver(
      ([entry]) => setShowFixedCta(!entry.isIntersecting),
      { threshold: 0.4 },
    );
    if (ofertaRef.current) obs.observe(ofertaRef.current);

    return () => {
      clearTimeout(timeout);
      obs.disconnect();
    };
  }, []);

  const scrollToOferta = () => {
    ofertaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-pink-100 selection:text-pink-900 overflow-x-hidden">

      {/* ── 1. ANNOUNCEMENT BAR ── */}
      <div className="sticky top-0 z-50 w-full bg-gradient-to-r from-[#EC4899] to-[#7C3AED] py-2 px-4 text-center text-white text-sm font-medium shadow-md">
        🎀 Oferta por tempo limitado — Garanta agora com desconto especial!
      </div>

      {/* ── 2. HERO ── */}
      <section className="pt-8 pb-10 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">

          {/* LEFT — copy */}
          <div className="flex-1 text-center lg:text-left">
            <motion.h1
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              style={{ lineHeight: 1.05, letterSpacing: '-2px', marginBottom: '16px' }}
              className="font-extrabold overflow-hidden"
            >
              <span className="block whitespace-nowrap" style={{ fontSize: 'clamp(22px, 5.8vw, 58px)' }}>
                <span style={{ background: 'linear-gradient(to right,#EC4899,#7C3AED)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>+1000</span>
                {' '}
                <span style={{ color: '#7C3AED' }}>Topos de Bolo</span>
              </span>
              <span className="block whitespace-nowrap" style={{ fontSize: 'clamp(22px, 5.8vw, 58px)' }}>
                <span style={{ color: '#1F2937' }}>Prontos para </span>
                <span style={{ color: '#EC4899' }}>faturar muito</span>
              </span>
            </motion.h1>

            <motion.p
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="text-base md:text-lg text-gray-600 mb-4 max-w-lg mx-auto lg:mx-0 leading-relaxed"
            >
              Economize tempo, surpreenda seus clientes e tenha centenas de modelos prontos para imprimir em alta qualidade.
            </motion.p>

            {/* benefits mini-list */}
            <motion.ul
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
              className="mb-5 flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-1.5 justify-center lg:justify-start text-sm font-medium text-gray-700"
            >
              {['Acesso imediato', 'Download automático', 'Alta qualidade', 'Impressão ilimitada'].map((t) => (
                <motion.li key={t} variants={fadeUp} className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#EC4899] shrink-0" /> {t}
                </motion.li>
              ))}
            </motion.ul>

            {/* MOBILE: image goes here (between headline and button) */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="lg:hidden relative mx-auto mb-5"
              style={{ width: '90%', maxWidth: '420px' }}
            >
              <motion.div animate={floatAnim.animate} className="relative">
                <Deco />
                <img
                  src={heroImage}
                  alt="Kit +1000 Topos de Bolo"
                  className="w-full h-auto rounded-2xl object-cover"
                  style={{
                    boxShadow: '0 20px 50px -8px rgba(236,72,153,0.30), 0 8px 20px -4px rgba(124,58,237,0.20)',
                    border: '3px solid rgba(252,231,243,0.8)',
                  }}
                />
              </motion.div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <GradientBtn onClick={scrollToOferta} className="sm:w-auto sm:px-10 py-4 text-base md:text-lg">
                QUERO GARANTIR MEU ACESSO →
              </GradientBtn>
            </motion.div>

            <motion.p
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="mt-3 text-xs text-gray-400 flex items-center justify-center lg:justify-start gap-1"
            >
              <Lock className="w-3 h-3" /> Compra 100% segura · Garantia de 7 dias
            </motion.p>
          </div>

          {/* RIGHT — image (desktop only) */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="hidden lg:block flex-shrink-0 relative"
            style={{ width: '45%', maxWidth: '560px' }}
          >
            <motion.div animate={floatAnim.animate} className="relative">
              <Deco />
              <img
                src={heroImage}
                alt="Kit +1000 Topos de Bolo"
                className="w-full h-auto rounded-3xl object-cover"
                style={{
                  boxShadow: '0 30px 70px -10px rgba(236,72,153,0.32), 0 10px 30px -5px rgba(124,58,237,0.22)',
                  border: '4px solid rgba(252,231,243,0.9)',
                }}
              />
              {/* floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl px-4 py-2.5 shadow-lg flex items-center gap-2 border border-pink-50">
                <span className="text-lg">🎉</span>
                <div>
                  <p className="text-xs font-bold text-gray-800 leading-none">+2.500 clientes</p>
                  <p className="text-xs text-yellow-500 mt-0.5">★★★★★ 4.9</p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-[#EC4899] to-[#7C3AED] text-white rounded-2xl px-3 py-2 shadow-lg text-center">
                <p className="text-xs font-bold leading-none">+1000</p>
                <p className="text-[10px] mt-0.5 opacity-90">modelos</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* ── 3. PAIN POINTS ── */}
      <section className="py-10 bg-[#FAFAFA] px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-7">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Você também passa por isso?</h2>
          </motion.div>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-7"
          >
            {painPoints.map((point, i) => (
              <motion.div
                key={i} variants={fadeUp}
                className="bg-white p-5 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.04)] hover:shadow-[0_6px_24px_rgba(236,72,153,0.10)] transition-all duration-300 hover:scale-[1.02] flex items-center gap-3"
              >
                <div className="w-11 h-11 rounded-xl bg-pink-50 flex items-center justify-center flex-shrink-0 text-[#EC4899]">
                  <point.icon className="w-5 h-5" />
                </div>
                <p className="text-gray-700 font-medium text-sm md:text-base">{point.text}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <div className="rounded-2xl bg-gradient-to-r from-[#C084FC] to-[#EC4899] p-7 md:p-9 text-center shadow-lg">
              <h3 className="text-xl md:text-3xl font-bold text-white tracking-tight">
                Foi pensando nisso que criamos o Kit com +1000 Topos de Bolo.
              </h3>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 4. BENEFITS ── */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-7">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Veja tudo que você recebe</h2>
          <p className="text-base text-gray-500">Mais de 1000 modelos profissionais prontos para imprimir.</p>
        </motion.div>

        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4"
        >
          {benefits.map((benefit, i) => (
            <motion.div
              key={i} variants={fadeUp}
              className="bg-white p-5 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.04)] hover:shadow-[0_6px_24px_rgba(124,58,237,0.10)] transition-all duration-300 hover:scale-[1.02] flex flex-col items-center text-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FCE7F3] to-[#E9D5FF] flex items-center justify-center">
                <Check className="w-5 h-5 text-[#7C3AED]" />
              </div>
              <p className="text-gray-800 font-semibold text-sm md:text-base leading-snug">{benefit}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── 5. PRICING ── */}
      <section id="oferta" ref={ofertaRef} className="py-10 bg-[#FAFAFA] px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-7">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Escolha seu plano</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">

            {/* Card Essencial */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="bg-white rounded-3xl p-6 shadow-[0_6px_24px_rgb(0,0,0,0.06)] flex flex-col"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-1">KIT ESSENCIAL</h3>
              <div className="mb-4">
                <span className="text-4xl font-black text-gray-900">R$ 9,90</span>
                <p className="text-xs text-gray-400 mt-0.5">Pagamento único</p>
              </div>
              <ul className="space-y-2.5 mb-5 flex-1">
                {['+100 Topos de Bolo', 'Arquivos prontos', 'Alta resolução', 'Impressão ilimitada'].map((f, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-gray-700 text-sm">
                    <Check className="w-4 h-4 text-[#EC4899] shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <div className="flex items-center justify-center gap-1.5 text-xs text-gray-400 mb-3">
                  <ShieldCheck className="w-3.5 h-3.5 text-green-500" /> Garantia de 7 dias inclusa
                </div>
                <button
                  onClick={scrollToOferta}
                  className="w-full py-4 text-base font-bold rounded-full border-2 border-gray-200 text-gray-700 hover:border-[#EC4899] hover:text-[#EC4899] transition-all duration-200 hover:scale-[1.02]"
                >
                  COMPRAR AGORA
                </button>
                <p className="text-center text-xs text-gray-400 mt-2 flex items-center justify-center gap-1">
                  <Lock className="w-3 h-3" /> Compra 100% segura
                </p>
              </div>
            </motion.div>

            {/* Card Premium */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="relative p-[3px] rounded-3xl bg-gradient-to-b from-[#EC4899] to-[#7C3AED] shadow-[0_0_40px_rgba(124,58,237,0.28)] md:scale-[1.03] z-10 flex flex-col"
            >
              <div className="absolute -top-4 left-0 right-0 flex justify-center z-20">
                <span className="bg-gradient-to-r from-[#EC4899] to-[#7C3AED] text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg tracking-wider">
                  MAIS ESCOLHIDO
                </span>
              </div>
              <div className="bg-white rounded-[calc(1.5rem-3px)] p-6 h-full flex flex-col">
                <h3 className="text-lg font-bold text-[#7C3AED] mb-1 mt-1">KIT PREMIUM</h3>
                <div className="mb-4">
                  <span className="text-4xl font-black text-gray-900">R$ 17,90</span>
                  <p className="text-xs text-gray-400 mt-0.5">Pagamento único</p>
                </div>
                <ul className="space-y-2.5 mb-5 flex-1">
                  {['+1000 Topos de Bolo', 'Todos os temas', 'Atualizações', 'Alta resolução', 'Impressão ilimitada', 'Novos modelos exclusivos'].map((f, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-gray-800 text-sm font-medium">
                      <Check className="w-4 h-4 text-[#7C3AED] shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <div className="flex items-center justify-center gap-1.5 text-xs text-gray-400 mb-3">
                    <ShieldCheck className="w-3.5 h-3.5 text-green-500" /> Garantia de 7 dias inclusa
                  </div>
                  <GradientBtn className="py-4 text-base">
                    QUERO GARANTIR MEU ACESSO →
                  </GradientBtn>
                  <p className="text-center text-xs text-gray-400 mt-2 flex items-center justify-center gap-1">
                    <Lock className="w-3 h-3" /> Compra 100% segura
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 6. TESTIMONIALS ── */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-7">
          <div className="inline-flex items-center gap-2 bg-yellow-50 text-yellow-700 px-4 py-1.5 rounded-full text-xs font-semibold mb-4">
            +2.500 clientes satisfeitos <span className="text-yellow-400">•</span> ★★★★★ 4.9
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">O que nossas clientes dizem</h2>
        </motion.div>

        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {testimonials.map((test, i) => (
            <motion.div
              key={i} variants={fadeUp}
              className="bg-white p-5 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.04)] hover:shadow-[0_6px_24px_rgba(236,72,153,0.08)] transition-all duration-300 hover:scale-[1.02] border border-gray-50 flex flex-col"
            >
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 italic text-sm leading-relaxed mb-4 flex-1">"{test.quote}"</p>
              <div className="flex items-center gap-3">
                <img src={test.avatar} alt={test.name} className="w-11 h-11 rounded-full object-cover shadow-sm border-2 border-pink-50" />
                <div>
                  <h4 className="font-bold text-gray-900 text-sm flex items-center gap-1">
                    {test.name}
                    <span className="inline-flex items-center bg-green-100 text-green-700 rounded-full px-1.5 py-0.5 text-[10px] font-semibold gap-0.5">
                      <Check className="w-2.5 h-2.5" /> Verificado
                    </span>
                  </h4>
                  <p className="text-xs text-gray-400">{test.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── 7. GUARANTEE ── */}
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="max-w-3xl mx-auto bg-gradient-to-br from-[#FCE7F3]/60 to-white p-8 md:p-12 rounded-3xl shadow-[0_6px_32px_rgb(0,0,0,0.05)] border border-pink-50 text-center"
        >
          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-[#EC4899] to-[#7C3AED] rounded-full flex items-center justify-center mb-5 shadow-lg">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Garantia de 7 Dias</h2>
          <p className="text-base text-gray-600 mb-6 max-w-xl mx-auto leading-relaxed">
            Se por qualquer motivo você não gostar do material, devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia.
          </p>
          <GradientBtn onClick={scrollToOferta} className="sm:w-auto sm:px-10 py-4 text-base font-bold">
            QUERO GARANTIR MEU ACESSO →
          </GradientBtn>
        </motion.div>
      </section>

      {/* ── 8. FAQ ── */}
      <section className="py-10 bg-[#FAFAFA] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Perguntas Frequentes</h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <Accordion type="single" collapsible className="w-full bg-white rounded-2xl p-3 md:p-5 shadow-sm">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-b border-gray-100 last:border-0 px-1 md:px-2">
                  <AccordionTrigger className="text-left font-semibold text-gray-800 py-4 hover:text-[#EC4899] hover:no-underline transition-colors text-sm md:text-base">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 pb-4 leading-relaxed text-sm">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* ── 9. FOOTER ── */}
      <footer className="bg-white py-8 border-t border-gray-100 px-4 text-center">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-lg font-bold bg-gradient-to-r from-[#EC4899] to-[#7C3AED] bg-clip-text text-transparent mb-4 inline-block">
            Topos de Bolo Premium
          </h2>
          <div className="flex flex-wrap justify-center gap-5 text-sm text-gray-400 mb-4 font-medium">
            <a href="#" className="hover:text-[#EC4899] transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-[#EC4899] transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-[#EC4899] transition-colors">Contato</a>
          </div>
          <p className="text-xs text-gray-400">© 2025 Topos de Bolo Premium. Todos os direitos reservados.</p>
        </div>
      </footer>

      {/* ── FIXED MOBILE CTA ── */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: showFixedCta ? 0 : 80, opacity: showFixedCta ? 1 : 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="fixed bottom-0 left-0 right-0 z-50 lg:hidden"
        style={{ filter: 'drop-shadow(0 -4px 16px rgba(236,72,153,0.30))' }}
        aria-hidden={!showFixedCta}
      >
        <button
          onClick={scrollToOferta}
          style={{
            width: '100%',
            height: '60px',
            background: 'linear-gradient(to right,#EC4899,#c026a8)',
            color: 'white',
            fontWeight: 700,
            fontSize: '16px',
            borderRadius: '20px 20px 0 0',
            border: 'none',
            cursor: 'pointer',
            letterSpacing: '0.01em',
          }}
        >
          💖 Quero Garantir Meu Acesso
        </button>
      </motion.div>

    </div>
  );
}
