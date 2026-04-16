import React from "react";
import { motion } from "motion/react";
import { 
  ChevronRight, 
  ArrowRight, 
  CheckCircle2, 
  Target, 
  Layers, 
  Zap, 
  TrendingUp, 
  ShieldCheck,
  Map,
  Compass,
  Hammer
} from "lucide-react";

const FadeIn = ({ 
  children, 
  delay = 0, 
  className = "", 
  direction = "up", 
  distance = 20,
  key 
}: { 
  children: React.ReactNode; 
  delay?: number; 
  className?: string; 
  direction?: "up" | "down" | "left" | "right";
  distance?: number;
  key?: React.Key 
}) => {
  const directions = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance }
  };

  return (
    <motion.div
      key={key}
      initial={{ opacity: 0, ...directions[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const Section = ({ 
  children, 
  className = "", 
  variant = "night" 
}: { 
  children: React.ReactNode; 
  className?: string; 
  variant?: "night" | "cream" 
}) => (
  <section className={`min-h-screen flex flex-col justify-center py-24 px-6 md:px-12 lg:px-24 ${
    variant === "night" ? "bg-night text-white" : "bg-cream text-night"
  } ${className}`}>
    <div className="max-w-7xl mx-auto w-full">
      {children}
    </div>
  </section>
);

export default function ProposalPage() {
  return (
    <div className="overflow-x-hidden selection:bg-gold selection:text-night">
      {/* HERO SECTION */}
      <Section variant="night" className="relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ duration: 2 }}
          className="absolute top-0 left-0 w-full h-full pointer-events-none"
        >
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              x: [0, 50, 0],
              y: [0, 30, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-gold/20 blur-[120px] rounded-full" 
          />
          <motion.div 
            animate={{ 
              scale: [1.2, 1, 1.2],
              x: [0, -50, 0],
              y: [0, -30, 0]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber/10 blur-[120px] rounded-full" 
          />
        </motion.div>
        
        <div className="relative z-10 space-y-8">
          <FadeIn direction="down">
            <span className="text-gold uppercase tracking-[0.3em] text-xs font-semibold mb-6 block">
              Proposta Estratégica • Consultoria Plano A
            </span>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-9xl leading-[1.05] max-w-5xl font-medium">
              Você não precisa de <span className="italic font-light">mais conhecimento.</span><br />
              Você precisa <span className="text-gold-gradient">estruturar</span> o que já vive.
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.4}>
            <p className="font-sans text-zinc-400 text-lg md:text-xl max-w-2xl leading-relaxed font-light">
              Essa proposta não é sobre aprender algo novo. 
              É sobre transformar o que já existe em algo estruturado, sustentável e escalável.
            </p>
          </FadeIn>
        </div>
      </Section>

      {/* LEITURA DO CLIENTE */}
      <Section variant="cream">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-tight font-medium">
              Onde você está <br />
              <span className="italic text-zinc-500 font-light">neste momento.</span>
            </h2>
          </FadeIn>
          
          <div className="space-y-12">
            <div className="space-y-6">
              <FadeIn delay={0.2} direction="right">
                <h3 className="font-serif text-gold font-semibold uppercase tracking-widest text-sm border-b border-gold/30 pb-2 inline-block">
                  Já existe
                </h3>
              </FadeIn>
              <ul className="space-y-4">
                {["vivência profunda", "transição real de carreira", "experiência com pessoas", "prática terapêutica"].map((item, i) => (
                  <FadeIn key={i} delay={0.3 + i * 0.1} direction="left" distance={10}>
                    <li className="flex items-center gap-4 text-xl md:text-2xl font-sans">
                      <CheckCircle2 className="text-gold w-6 h-6 shrink-0" />
                      {item}
                    </li>
                  </FadeIn>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <FadeIn delay={0.6} direction="right">
                <h3 className="font-serif text-zinc-400 font-semibold uppercase tracking-widest text-sm border-b border-zinc-200 pb-2 inline-block">
                  Falta estrutura
                </h3>
              </FadeIn>
              <ul className="space-y-4">
                {["método claro", "produto estruturado", "direção de crescimento"].map((item, i) => (
                  <FadeIn key={i} delay={0.7 + i * 0.1} direction="left" distance={10}>
                    <li className="flex items-center gap-4 text-xl md:text-2xl font-sans text-zinc-400 italic">
                      <div className="w-6 h-[1px] bg-zinc-300 shrink-0" />
                      {item}
                    </li>
                  </FadeIn>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* O PROBLEMA */}
      <Section variant="night">
        <FadeIn direction="down">
          <div className="text-center mb-24">
            <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl mb-8 font-medium">O Gargalo Prático</h2>
            <div className="h-1 w-24 bg-gold mx-auto" />
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {[
            { title: "Atende", desc: "não escala", icon: Target },
            { title: "Cria", desc: "não estrutura", icon: Layers },
            { title: "Entrega", desc: "não vira sistema", icon: Zap }
          ].map((item, i) => (
            <FadeIn key={i} delay={i * 0.2} direction="up" distance={40}>
              <div className="p-10 border border-white/10 bg-white/5 hover:bg-white/10 transition-all group relative overflow-hidden">
                <motion.div 
                  className="absolute top-0 left-0 w-full h-1 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"
                />
                <item.icon className="w-10 h-10 text-gold mb-8 group-hover:scale-110 transition-transform" />
                <h3 className="font-serif text-3xl md:text-4xl mb-4 font-medium">{item.title}</h3>
                <p className="text-gold text-xl italic font-light">→ {item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.6}>
          <div className="mt-20 text-center">
            <p className="text-zinc-500 uppercase tracking-[0.4em] text-xs mb-4">Consequência Inevitável</p>
            <h3 className="font-serif text-4xl md:text-5xl text-gold-gradient italic">
              "tudo depende de você"
            </h3>
          </div>
        </FadeIn>
      </Section>

      {/* QUEBRA DE OBJEÇÃO */}
      <Section variant="cream" className="text-center">
        <FadeIn>
          <div className="max-w-5xl mx-auto space-y-10">
            <p className="text-zinc-400 uppercase tracking-[0.4em] text-sm">A Realidade</p>
            <h2 className="font-serif text-5xl md:text-8xl lg:text-9xl leading-[1.1] font-medium">
              Não é falta de capacidade. <br />
              <span className="text-gold italic font-light">É falta de estrutura.</span>
            </h2>
            <p className="text-zinc-500 text-xl md:text-3xl font-light max-w-3xl mx-auto leading-relaxed">
              Você não precisa de mais técnica. Você precisa organizar o que já existe.
            </p>
          </div>
        </FadeIn>
      </Section>

      {/* O QUE SERÁ FEITO */}
      <Section variant="night">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/10 border border-white/10">
          <div className="bg-night p-12 md:p-20 space-y-10">
            <FadeIn direction="left">
              <h3 className="font-serif text-zinc-500 uppercase tracking-widest text-sm mb-8">Entrada (O que você traz)</h3>
            </FadeIn>
            <ul className="space-y-8">
              {["o que você já vive", "o que você já faz", "o que você já entrega"].map((item, i) => (
                <FadeIn key={i} delay={0.2 + i * 0.1} direction="right">
                  <li className="font-sans text-2xl md:text-3xl flex items-center gap-6">
                    <span className="text-zinc-700 text-lg font-sans">0{i+1}</span>
                    {item}
                  </li>
                </FadeIn>
              ))}
            </ul>
          </div>
          <div className="bg-night p-12 md:p-20 space-y-10 border-t lg:border-t-0 lg:border-l border-white/10">
            <FadeIn delay={0.5} direction="right">
              <h3 className="font-serif text-gold uppercase tracking-widest text-sm mb-8">Saída (O que construímos)</h3>
            </FadeIn>
            <ul className="space-y-8">
              {["método", "produto", "direção"].map((item, i) => (
                <FadeIn key={i} delay={0.7 + i * 0.1} direction="left">
                  <li className="font-sans text-2xl md:text-3xl text-gold flex items-center gap-6">
                    <ArrowRight className="w-8 h-8" />
                    {item}
                  </li>
                </FadeIn>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* PROCESSO NA PRÁTICA */}
      <Section variant="cream">
        <FadeIn>
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl mb-20 font-medium">Na Prática</h2>
        </FadeIn>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-16">
          {[
            { title: "Transformar vivência em método", icon: Compass },
            { title: "Definir exatamente o que você vende", icon: Target },
            { title: "Organizar o formato do seu produto", icon: Layers },
            { title: "Estruturar crescimento sustentável", icon: TrendingUp }
          ].map((item, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="flex gap-8 items-start pb-10 border-b border-zinc-200">
                <div className="w-14 h-14 rounded-full border border-gold flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl md:text-4xl font-medium">{item.title}</h3>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* ANTES X DEPOIS */}
      <Section variant="night">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <FadeIn direction="right" distance={50}>
            <div className="space-y-10">
              <h3 className="font-serif text-5xl italic text-zinc-600">Hoje</h3>
              <div className="space-y-6">
                {["dependência total de você", "criação solta", "crescimento inconsistente"].map((item, i) => (
                  <FadeIn key={i} delay={0.2 + i * 0.1} direction="left" distance={10}>
                    <p className="text-2xl font-light text-zinc-400 border-l-2 border-zinc-800 pl-6">
                      {item}
                    </p>
                  </FadeIn>
                ))}
              </div>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.3} direction="left" distance={50}>
            <div className="space-y-10">
              <h3 className="font-serif text-5xl text-gold">Depois</h3>
              <div className="space-y-6">
                {["estrutura clara", "método organizado", "produto definido", "direção de crescimento"].map((item, i) => (
                  <FadeIn key={i} delay={0.5 + i * 0.1} direction="right" distance={10}>
                    <p className="text-2xl font-medium text-white border-l-2 border-gold pl-6">
                      {item}
                    </p>
                  </FadeIn>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* EIXOS (INFOGRÁFICO) */}
      <Section variant="cream" className="text-center">
        <FadeIn>
          <h2 className="font-serif text-4xl md:text-6xl mb-24 italic">Os Três Eixos</h2>
        </FadeIn>
        
        <div className="relative">
          {/* Connecting Line */}
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
            className="absolute top-1/2 left-0 w-full h-[1px] bg-zinc-200 -translate-y-1/2 hidden lg:block origin-left" 
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 relative z-10">
            {[
              { label: "MAPA", icon: Map, desc: "o que você veio sustentar" },
              { label: "ROTA", icon: Compass, desc: "como isso vira método" },
              { label: "OBRA", icon: Hammer, desc: "como isso vira produto e crescimento" }
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.3} direction="up" distance={30}>
                <div className="bg-cream space-y-6 px-4 group">
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-20 h-20 bg-night text-gold rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl transition-shadow group-hover:shadow-gold/20"
                  >
                    <item.icon className="w-8 h-8" />
                  </motion.div>
                  <h3 className="font-serif font-bold tracking-[0.5em] text-xl">{item.label}</h3>
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: 40 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.5 + i * 0.2 }}
                    className="h-[1px] bg-gold mx-auto" 
                  />
                  <p className="text-zinc-500 italic text-lg">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>

      {/* RESULTADO */}
      <Section variant="night">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <FadeIn>
            <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium leading-tight">Você sai <br /><span className="text-gold font-light italic">com:</span></h2>
          </FadeIn>
          
          <div className="grid grid-cols-1 gap-8">
            {["clareza do que está construindo", "método estruturado", "produto definido", "direção organizada", "base real para escalar"].map((item, i) => (
              <FadeIn key={i} delay={0.2 + i * 0.1} direction="left" distance={30}>
                <div className="flex items-center gap-8 p-8 border border-white/5 bg-white/5 hover:bg-white/10 transition-colors">
                  <CheckCircle2 className="text-gold w-7 h-7 shrink-0" />
                  <span className="text-xl md:text-3xl font-sans font-light">{item}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>

      {/* QUEBRA FINAL */}
      <Section variant="cream" className="text-center">
        <FadeIn>
          <div className="max-w-5xl mx-auto space-y-16">
            <h2 className="font-serif text-4xl md:text-7xl lg:text-8xl leading-tight font-medium">
              Ou você continua tentando <br />
              <span className="italic text-zinc-400 underline decoration-zinc-200 underline-offset-8 font-light">organizar sozinho…</span>
            </h2>
            <p className="text-3xl uppercase tracking-[0.5em] text-zinc-300 font-light">ou</p>
            <h2 className="font-serif text-4xl md:text-7xl lg:text-8xl leading-tight text-gold font-medium">
              estrutura isso de forma definitiva.
            </h2>
          </div>
        </FadeIn>
      </Section>

      {/* PLANO DE AÇÃO */}
      <Section variant="cream">
        <FadeIn>
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl mb-24 italic font-medium">Plano de Ação</h2>
        </FadeIn>
        
        <div className="space-y-12 max-w-5xl">
          {[
            { phase: "Fase 01", title: "Diagnóstico e Mapeamento", desc: "Identificação de toda a vivência e ativos que você já possui.", time: "Semana 1" },
            { phase: "Fase 02", title: "Estruturação do Método", desc: "Transformação da experiência em um passo a passo replicável.", time: "Semana 2-3" },
            { phase: "Fase 03", title: "Definição de Produto e Oferta", desc: "Criação da estrutura comercial e entrega do produto.", time: "Semana 4" },
            { phase: "Fase 04", title: "Organização de Processos e Escala", desc: "Sistematização para que o negócio não dependa apenas de você.", time: "Semana 5-6" }
          ].map((item, i) => (
            <FadeIn key={i} delay={i * 0.1} direction="right">
              <div className="flex flex-col md:flex-row gap-8 md:items-center p-10 border border-zinc-200 bg-white/50 hover:bg-white transition-colors">
                <div className="shrink-0">
                  <span className="font-serif text-gold font-bold tracking-[0.3em] uppercase text-xs block mb-2">{item.phase}</span>
                  <span className="text-zinc-400 text-sm font-sans font-light">{item.time}</span>
                </div>
                <div className="h-[1px] w-16 bg-zinc-200 hidden md:block" />
                <div>
                  <h3 className="font-serif text-2xl md:text-4xl mb-3 font-medium">{item.title}</h3>
                  <p className="text-zinc-500 font-sans text-lg font-light">{item.desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* INVESTIMENTO */}
      <Section variant="night" className="text-center">
        <FadeIn>
          <div className="inline-block p-1 bg-gradient-to-r from-amber-200 via-gold to-amber-500 mb-8">
            <div className="bg-night px-12 py-24 md:px-32 md:py-40">
              <p className="text-zinc-500 uppercase tracking-[0.6em] text-sm mb-8 font-light">Proposta de Valor</p>
              <h2 className="font-serif text-6xl md:text-9xl mb-10 font-medium tracking-tight">
                R$ 18.000
              </h2>
              <div className="h-[1px] w-24 bg-gold mx-auto mb-10" />
              <p className="text-zinc-400 text-xl md:text-2xl max-w-lg mx-auto leading-relaxed font-light italic">
                A forma de pagamento pode ser organizada de forma a sustentar o processo.
              </p>
            </div>
          </div>
        </FadeIn>
      </Section>

      {/* POSICIONAMENTO FINAL & CTA */}
      <Section variant="cream" className="text-center">
        <FadeIn>
          <div className="space-y-20">
            <div className="space-y-8">
              <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium">Isso não é uma mentoria.</h2>
              <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl text-zinc-400 italic font-light">Não é conteúdo.</h2>
              <div className="h-1 w-24 bg-gold mx-auto" />
              <h2 className="font-serif text-5xl md:text-8xl lg:text-9xl text-gold-gradient font-bold tracking-tight">É estruturação real.</h2>
            </div>
            
            <div className="pt-10 space-y-10">
              <p className="text-zinc-500 italic text-2xl font-light">Se fizer sentido, a gente começa.</p>
            </div>
          </div>
        </FadeIn>
        
        <footer className="mt-32 pt-12 border-t border-zinc-200 text-zinc-400 text-xs uppercase tracking-widest">
          © 2026 Consultoria Plano A • Confidencial & Exclusivo
        </footer>
      </Section>
    </div>
  );
}
