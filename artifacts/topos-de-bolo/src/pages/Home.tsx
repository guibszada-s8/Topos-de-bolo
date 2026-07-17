import { motion, useInView, type Variants, type TargetAndTransition } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ShieldCheck,
  Star,
  LightbulbOff,
  Clock,
  TrendingUp,
  Wallet,
  Lock,
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

// Assets
import heroImage from '@assets/hero-image-new.png';
import canvaLogo from '@assets/canva-logo.png';
import avatar1 from '@assets/generated_images/avatar-1_3.jpg';
import avatar2 from '@assets/generated_images/avatar-2_3.jpg';
import avatar3 from '@assets/generated_images/avatar-3_3.jpg';
import gallery1 from '@assets/gallery-1.png';
import gallery2 from '@assets/gallery-2.png';
import gallery3 from '@assets/gallery-3.png';
import gallery4 from '@assets/gallery-4.png';

/* ─── Gallery Carousel ─── */
function GalleryCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const posRef = useRef(0);
  const startTsRef = useRef<number | null>(null);
  const pausedRef = useRef(false);
  const inView = useInView(containerRef, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!inView) return;
    const track = trackRef.current;
    if (!track) return;

    const FAST = 3.2;    // px/frame — initial burst
    const CRUISE = 1.1;  // px/frame — sustained speed
    const EASE_MS = 2400; // ms to ease from fast → cruise

    function tick(ts: number) {
      if (!track) return;
      if (startTsRef.current === null) startTsRef.current = ts;
      const elapsed = ts - startTsRef.current;

      if (!pausedRef.current) {
        const t = Math.min(elapsed / EASE_MS, 1);
        // ease-out cubic: fast start → smooth deceleration to cruise
        const eased = 1 - (1 - t) ** 3;
        const speed = FAST + (CRUISE - FAST) * eased;

        posRef.current -= speed;

        // Seamless loop: snap back by exactly half the track width
        const halfW = track.scrollWidth / 2;
        if (posRef.current <= -halfW) {
          posRef.current += halfW;
        }

        track.style.transform = `translate3d(${posRef.current}px,0,0)`;
      }

      rafRef.current = requestAnimationFrame(tick);
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [inView]);

  const doubled = [...galleryImages, ...galleryImages];

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden w-full select-none"
      onMouseEnter={() => { pausedRef.current = true; }}
      onMouseLeave={() => { pausedRef.current = false; }}
      onTouchStart={() => { pausedRef.current = true; }}
      onTouchEnd={() => { pausedRef.current = false; }}
      onTouchCancel={() => { pausedRef.current = false; }}
    >
      <div
        ref={trackRef}
        className="flex gap-3"
        style={{ width: 'max-content', willChange: 'transform' }}
      >
        {doubled.map((img, i) => (
          <div
            key={i}
            className="shrink-0 overflow-hidden rounded-2xl shadow-[0_4px_18px_rgba(0,0,0,0.10)] hover:scale-[1.03] hover:shadow-[0_8px_30px_rgba(0,0,0,0.16)] transition-shadow duration-300 cursor-pointer"
            style={{ width: 'clamp(280px, 38vw, 440px)', height: 'clamp(280px, 38vw, 440px)' }}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── CountUp component ─── */
function CountUp({ target, duration = 1200 }: { target: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = Math.round(duration / 16);
    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.min(Math.floor(eased * target), target));
      if (frame >= totalFrames) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return <span ref={ref}>{count.toLocaleString('pt-BR')}</span>;
}

/* ─── animation variants ─── */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};
const stagger: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const floatAnim: { animate: TargetAndTransition } = {
  animate: {
    y: [0, -10, 0],
    transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
  },
};
const canvaFloat: { animate: TargetAndTransition } = {
  animate: {
    y: [0, -3, 0],
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
  },
};

/* ─── data ─── */
const painPoints = [
  { icon: LightbulbOff, text: 'Não sabe usar programas complicados de edição?' },
  { icon: TrendingUp,   text: 'Quer fazer uma renda extra trabalhando de casa?' },
  { icon: Clock,        text: 'Perde muito tempo criando tudo do zero?' },
  { icon: Star,         text: 'Gostaria de entregar trabalhos mais profissionais?' },
];

const earningRows = [
  { label: 'Iniciante',     color: '#F9A8D4', qty: 20,  price: 15, total: 300  },
  { label: 'Intermediário', color: '#F472B6', qty: 60,  price: 18, total: 1080 },
  { label: 'Avançado',      color: '#EC4899', qty: 150, price: 20, total: 3000 },
];

const galleryImages = [
  { src: gallery1, alt: 'Topo Dia dos Pais – Carlos' },
  { src: gallery2, alt: 'Topo Barbie – Carolina 10 anos' },
  { src: gallery3, alt: 'Topo Pokémon – Lorenzo 10 anos' },
  { src: gallery4, alt: 'Topo Flamengo – Gabriel' },
];

const testimonials = [
  { quote: 'Devia ter comprado antes mulher kkkkkkk 😂 Facilitou demais minha rotina e agora faço meus pedidos muito mais rápido.', name: 'Mariana S.', city: 'São Paulo, SP', role: 'Decoradora de Festas', avatar: avatar1 },
  { quote: 'Eu nunca tinha usado Canva e achei que ia ser complicado, mas os arquivos vêm praticamente prontos. Aprendi rapidinho.', name: 'Camila R.', city: 'Belo Horizonte, MG', role: 'Confeiteira', avatar: avatar2 },
  { quote: 'As clientes adoraram os modelos novos. Já estou usando quase todo dia e economizei muito tempo criando topo.', name: 'Beatriz M.', city: 'Fortaleza, CE', role: 'Loja de Festas', avatar: avatar3 },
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
  const ofertaRef = useRef<HTMLElement>(null);

  /* countdown timer — resets to 1h59m48s on expiry */
  const INITIAL_SECS = 1 * 3600 + 59 * 60 + 48;
  const [secsLeft, setSecsLeft] = useState(INITIAL_SECS);
  useEffect(() => {
    const id = setInterval(() => {
      setSecsLeft(s => (s <= 1 ? INITIAL_SECS : s - 1));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const scrollToOferta = () => {
    ofertaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-pink-100 selection:text-pink-900 overflow-x-hidden">

      {/* ── 1. ANNOUNCEMENT BAR ── */}
      <div className="sticky top-0 z-50 w-full bg-gradient-to-r from-[#EC4899] to-[#7C3AED] py-1.5 px-4 shadow-md">
        <div className="flex items-center justify-center gap-3">
          <span className="text-white text-xs sm:text-[13px] font-semibold tracking-wide whitespace-nowrap">
            ⏳ Oferta por tempo limitado
          </span>
          <span className="bg-white rounded-full px-3 py-0.5 text-[#EC4899] font-bold text-xs sm:text-[13px] tabular-nums tracking-widest whitespace-nowrap shadow-sm">
            {String(Math.floor(secsLeft / 3600)).padStart(2, '0')}:{String(Math.floor((secsLeft % 3600) / 60)).padStart(2, '0')}:{String(secsLeft % 60).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* ── 2. HERO ── */}
      <section className="pt-8 pb-10 lg:pt-12 lg:pb-14 px-4 sm:px-6 lg:px-12 max-w-[1400px] mx-auto overflow-hidden">
        <div className="flex flex-col lg:grid lg:grid-cols-[45%_55%] items-center gap-8 lg:gap-10">

          {/* LEFT — copy */}
          <div className="w-full text-center lg:text-left">
            <motion.h1
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              style={{ lineHeight: 1.05, letterSpacing: '-2px', marginBottom: '16px' }}
              className="font-extrabold overflow-hidden"
            >
              <span className="block whitespace-nowrap" style={{ fontSize: 'clamp(22px, 4vw, 44px)' }}>
                <span style={{ background: 'linear-gradient(to right,#EC4899,#7C3AED)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>+3000</span>
                {' '}
                <span style={{ color: '#7C3AED' }}>Topos de Bolo</span>
              </span>
              <span className="block whitespace-nowrap lg:whitespace-normal" style={{ fontSize: 'clamp(22px, 4vw, 44px)' }}>
                <span style={{ color: '#1F2937' }}>Prontos para </span>
                <span style={{ color: '#EC4899' }}>faturar muito</span>
              </span>
            </motion.h1>

            {/* benefits mini-list + Canva trust badge */}
            <div className="mb-4 flex flex-col items-center lg:flex-row lg:items-center lg:justify-start gap-4">
              {/* checklist */}
              <motion.ul
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
                className="flex flex-col gap-y-1 text-[13px] font-medium text-gray-700 text-center lg:text-left"
              >
                {[
                  'Temas infantis, adultos e especiais',
                  'Acesso pelo celular ou computador',
                  'Personalize em minutos',
                  'Suporte humanizado',
                ].map((t) => (
                  <motion.li key={t} variants={fadeUp} className="flex items-center justify-center lg:justify-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#EC4899] shrink-0" /> {t}
                  </motion.li>
                ))}
              </motion.ul>

              {/* Canva trust badge — no card, no background, transparent PNG */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: 0.3 }}
                className="flex justify-center lg:justify-start lg:pl-3 shrink-0"
              >
                <motion.div animate={canvaFloat.animate} className="flex flex-col items-center gap-1 select-none">
                  <span
                    className="text-[9px] font-semibold tracking-[0.13em] uppercase"
                    style={{ color: '#EC4899', fontFamily: 'Inter, sans-serif' }}
                  >
                    FÁCIL DE EDITAR
                  </span>
                  <img
                    src={canvaLogo}
                    alt="Canva"
                    className="w-10 h-10 object-contain"
                    draggable={false}
                  />
                </motion.div>
              </motion.div>
            </div>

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
                  alt="Kit +3000 Topos de Bolo"
                  className="w-full h-auto rounded-2xl object-cover"
                  style={{
                    boxShadow: '0 20px 50px -8px rgba(236,72,153,0.30), 0 8px 20px -4px rgba(124,58,237,0.20)',
                    border: '3px solid rgba(252,231,243,0.8)',
                  }}
                />
              </motion.div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <GradientBtn onClick={scrollToOferta} className="sm:w-auto sm:px-12 py-4 text-sm font-bold tracking-wide">
                QUERO MEU ACESSO AGORA →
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
            className="hidden lg:block w-full relative"
            style={{ paddingTop: '20px', paddingRight: '20px', paddingBottom: '20px', paddingLeft: '8px' }}
          >
            <motion.div animate={floatAnim.animate} className="relative">
              <Deco />
              <img
                src={heroImage}
                alt="Kit +3000 Topos de Bolo"
                className="w-full h-auto rounded-3xl object-contain"
                style={{
                  boxShadow: '0 30px 70px -10px rgba(236,72,153,0.32), 0 10px 30px -5px rgba(124,58,237,0.22)',
                  border: '4px solid rgba(252,231,243,0.9)',
                }}
              />
              {/* floating badge — bottom-left, inside padding zone */}
              <div className="absolute bottom-0 left-0 bg-white rounded-2xl px-4 py-2.5 shadow-lg flex items-center gap-2 border border-pink-50">
                <span className="text-lg">🎉</span>
                <div>
                  <p className="text-xs font-bold text-gray-800 leading-none">+2.500 clientes</p>
                  <p className="text-xs text-yellow-500 mt-0.5">★★★★★ 4.9</p>
                </div>
              </div>
              {/* floating badge — top-right, inside padding zone */}
              <div className="absolute top-0 right-0 bg-gradient-to-br from-[#EC4899] to-[#7C3AED] text-white rounded-2xl px-3 py-2 shadow-lg text-center">
                <p className="text-xs font-bold leading-none">+3000</p>
                <p className="text-[10px] mt-0.5 opacity-90">modelos</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* ── 3. PAIN POINTS ── */}
      <section className="py-10 lg:py-16 bg-[#FAFAFA] px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-7 lg:mb-10">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900">Você também passa por isso?</h2>
          </motion.div>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7 items-stretch"
          >
            {painPoints.map((point, i) => (
              <motion.div
                key={i} variants={fadeUp}
                className="bg-white p-5 sm:p-7 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.05)] hover:shadow-[0_6px_28px_rgba(236,72,153,0.12)] transition-all duration-300 hover:scale-[1.02] flex items-center gap-3 sm:gap-4 h-full"
              >
                <div className="w-14 h-14 rounded-2xl bg-pink-50 flex items-center justify-center flex-shrink-0 text-[#EC4899]">
                  <point.icon className="w-6 h-6" />
                </div>
                <p className="text-gray-700 font-semibold text-base leading-snug">{point.text}</p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* ── 3b. GALLERY ── */}
      <section className="py-10 lg:py-16 overflow-hidden">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-8 px-4">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
            Veja alguns trabalhos feitos com nossos Topos
          </h2>
          <p className="text-base text-gray-500 max-w-2xl mx-auto">
            Alguns dos nossos clientes já utilizando o Kit para criar trabalhos incríveis.
          </p>
        </motion.div>
        <GalleryCarousel />
      </section>

      {/* ── 4. EARNINGS TABLE ── */}
      <section className="py-10 lg:py-16 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
        {/* heading */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-8 lg:mb-10">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
            Quanto você pode faturar vendendo Topos de Bolo?
          </h2>
          <p className="text-base text-gray-500 max-w-2xl mx-auto">
            Com poucos pedidos por mês você consegue gerar uma excelente renda extra.
          </p>
        </motion.div>

        {/* ── DESKTOP TABLE (md+) ── */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="hidden md:block bg-white rounded-3xl shadow-[0_4px_28px_rgba(0,0,0,0.05)] overflow-hidden border border-gray-100"
        >
          {/* header */}
          <div className="grid grid-cols-4 bg-gray-50 px-10 py-4 border-b border-gray-100">
            {['Cenário', 'Topos vendidos/mês', 'Preço médio', 'Faturamento estimado'].map((h) => (
              <span key={h} className="text-[11px] font-semibold uppercase tracking-widest text-gray-400">{h}</span>
            ))}
          </div>
          {/* rows */}
          {earningRows.map((row, i) => (
            <div
              key={i}
              className={`grid grid-cols-4 items-center px-10 py-8 ${i < earningRows.length - 1 ? 'border-b border-gray-100' : ''} hover:bg-gray-50/60 transition-colors duration-200`}
            >
              <span className="text-base font-bold tracking-tight uppercase" style={{ color: row.color }}>{row.label}</span>
              <span className="text-base text-gray-500">{row.qty} topos</span>
              <span className="text-base text-gray-500">R${row.price}</span>
              <span className="text-2xl font-extrabold tabular-nums" style={{ color: '#EC4899' }}>
                R$<CountUp target={row.total} duration={1400} />/mês
              </span>
            </div>
          ))}
        </motion.div>

        {/* ── MOBILE CLEAN LIST (< md) ── */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
          className="md:hidden bg-white rounded-2xl overflow-hidden border border-gray-100"
        >
          {earningRows.map((row, i) => (
            <motion.div
              key={i} variants={fadeUp}
              className={`px-5 py-5 ${i < earningRows.length - 1 ? 'border-b border-gray-100' : ''}`}
            >
              <p className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: row.color }}>{row.label}</p>
              <p className="text-sm text-gray-500 mb-2">
                {row.qty} Topos/mês &nbsp;·&nbsp; Preço médio: R${row.price}
              </p>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-0.5">Faturamento estimado</p>
              <p className="text-2xl font-extrabold tabular-nums" style={{ color: '#EC4899' }}>
                R$<CountUp target={row.total} duration={1400} />/mês
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── 5. PRICING ── */}
      <section id="oferta" ref={ofertaRef} className="py-10 lg:py-16 bg-[#FAFAFA] px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-7 lg:mb-10">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900">Escolha seu plano</h2>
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
                {['+120 Topos de Bolo', 'Arquivos prontos', 'Alta resolução', 'Impressão ilimitada'].map((f, i) => (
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
                  onClick={() => window.open('https://pay.wiapy.com/6a58e493ce075c6b0a30bf24', '_blank')}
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
                  <span className="text-4xl font-black text-gray-900">R$ 24,90</span>
                  <p className="text-xs text-gray-400 mt-0.5">Pagamento único</p>
                </div>
                <ul className="space-y-2.5 mb-3 flex-1">
                  <li className="flex items-start gap-2.5 text-gray-800 text-sm font-medium">
                    <Check className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                    <span><span className="text-[#EC4899] font-extrabold text-base">+3000</span> Topos de Bolo</span>
                  </li>
                  {['Todos os temas', 'Atualizações', 'Alta resolução', 'Impressão ilimitada', 'Novos modelos exclusivos', 'Novos Modelos Atualizados Frequentemente', 'Organização por Categorias para Encontrar Tudo em Segundos'].map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-gray-800 text-sm font-medium">
                      <Check className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" /> {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <div className="flex items-center justify-center gap-1.5 text-xs text-gray-400 mb-3">
                    <ShieldCheck className="w-3.5 h-3.5 text-green-500" /> Garantia de 7 dias inclusa
                  </div>
                  <GradientBtn onClick={() => window.open('https://pay.wiapy.com/9J-tPvDW0W3b', '_blank')} className="py-4 text-sm font-bold tracking-wide">
                    QUERO MEU ACESSO →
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
      <section className="py-10 lg:py-16 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-7 lg:mb-10">
          <div className="inline-flex items-center gap-2 bg-yellow-50 text-yellow-700 px-4 py-1.5 rounded-full text-xs font-semibold mb-4">
            +2.500 clientes satisfeitos <span className="text-yellow-400">•</span> ★★★★★ 4.9
          </div>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900">O que nossas clientes dizem</h2>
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
              <p className="text-gray-700 text-sm leading-relaxed mb-4 flex-1">"{test.quote}"</p>
              <div className="flex items-center gap-3">
                <img src={test.avatar} alt={test.name} className="w-12 h-12 rounded-full object-cover shadow-sm border-2 border-pink-100" />
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-gray-900 text-sm">{test.name}</h4>
                  <p className="text-xs text-gray-400">{(test as any).city}</p>
                  <span className="inline-flex items-center bg-green-50 text-green-700 rounded-full px-2 py-0.5 text-[10px] font-semibold gap-0.5 mt-1">
                    <Check className="w-2.5 h-2.5" /> Compra Verificada
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── 7. GUARANTEE ── */}
      <section className="py-10 lg:py-16 px-4 sm:px-6 lg:px-8">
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
          <GradientBtn onClick={scrollToOferta} className="sm:w-auto sm:px-10 py-4 text-sm font-bold tracking-wide">
            QUERO MEU ACESSO →
          </GradientBtn>
        </motion.div>
      </section>

      {/* ── 8. FAQ ── */}
      <section className="py-10 lg:py-16 bg-[#FAFAFA] px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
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


    </div>
  );
}
