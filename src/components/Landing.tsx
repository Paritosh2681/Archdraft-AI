import { motion, useScroll } from 'motion/react';
import { 
  ArrowRight, Box, FileText, Cpu, Shield, Clock, 
  Database, Zap, Lock, Grid, Activity, Layers, 
  ChevronDown, Hexagon, Terminal, Eye
} from 'lucide-react';
import { useRef } from 'react';
import HeroVisual from './HeroVisual';

export default function Landing({ onEnter }: { onEnter: () => void }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });

  return (
    <div ref={containerRef} className="relative w-full">
      {/* 1. Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6 pt-32 pb-20">
        <HeroVisual scrollYProgress={scrollYProgress} />
        
        <motion.div className="text-center z-10 pointer-events-none mt-12 flex flex-col items-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block px-5 py-2 border border-draft/20 mb-12 bg-draft/5 backdrop-blur-sm pointer-events-auto"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-technical flex items-center gap-3 opacity-80">
              <span className="w-1.5 h-1.5 bg-draft animate-pulse" />
              Local Neural Architecture // Offline
            </span>
          </motion.div>

          <h1 className="flex flex-col items-center text-5xl md:text-[88px] font-medium tracking-tight uppercase leading-[1.05] mb-12">
            <span className="opacity-90 font-light tracking-wide">Precision Intelligence</span>
            <span className="mt-4 px-10 py-3 border border-draft/20 bg-draft/5 backdrop-blur-md relative font-bold">
              <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-draft" />
              <span className="absolute top-0 right-0 w-2 h-2 border-t border-r border-draft" />
              <span className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-draft" />
              <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-draft" />
              For Architects
            </span>
          </h1>
          
          <p className="text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto mb-16 opacity-60 leading-relaxed">
            The architectural system running entirely offline. <br />
            Query documentation and generate structure-preserving renders on local silicon.
          </p>

          <div className="flex flex-col md:flex-row gap-8 justify-center items-center pointer-events-auto">
            <button
              onClick={onEnter}
              className="group relative px-12 py-5 bg-draft/10 border border-draft/30 text-draft hover:bg-draft hover:text-blueprint backdrop-blur-md transition-all duration-500 overflow-hidden flex items-center gap-4 shadow-[0_0_40px_rgba(244,246,249,0.05)] hover:shadow-[0_0_40px_rgba(244,246,249,0.2)]"
            >
              <span className="font-technical text-xs tracking-[0.3em] font-bold uppercase transition-colors">Initialize Command</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
            </button>
            <button className="px-12 py-5 border border-transparent text-draft/50 hover:text-draft hover:border-draft/20 transition-all duration-500 font-technical text-xs tracking-[0.3em] uppercase">
              Explore Protocol
            </button>
          </div>
        </motion.div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30 pointer-events-none">
          <span className="text-[8px] font-technical uppercase tracking-[0.5em] animate-pulse">System Online</span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-draft to-transparent" />
        </div>
      </section>

      {/* 2. Product Overview */}
      <section className="py-32 px-6 border-b border-draft/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <Reveal>
            <div className="flex flex-col gap-8">
              <h2 className="text-5xl font-bold uppercase tracking-tighter leading-none">
                The OS of <br /> Architectural Design.
              </h2>
              <p className="text-xl opacity-60 leading-relaxed max-w-xl">
                Cloud dependency stifles architectural iteration. ArchDraft reclaims the creative cycle by bridging the gap between documentation and visualization, processed natively on your GPU.
              </p>
              <div className="grid grid-cols-2 gap-8 mt-4">
                <Stat label="Latency" value="0.0ms" sub="Local Core Access" />
                <Stat label="Privacy" value="100%" sub="Air-Gapped Ops" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="aspect-video glass-panel relative group overflow-hidden border border-draft/20 p-8 flex items-center justify-center">
              <div className="blueprint-grid absolute inset-0 opacity-20" />
              <Layers className="w-32 h-32 opacity-10 group-hover:scale-110 transition-transform duration-1000" />
              <div className="scanline" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Core Systems */}
      <section className="py-32 px-6 bg-draft/5 relative">
        <div className="max-w-7xl mx-auto flex flex-col gap-24">
          <div className="flex flex-col gap-6 max-w-3xl">
            <h3 className="text-xs font-technical uppercase tracking-[0.5em] opacity-40">System Architecture</h3>
            <h2 className="text-6xl font-bold tracking-tighter uppercase leading-none">Two Pillars of Intelligence.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <SystemCard 
              icon={<FileText className="w-10 h-10" />}
              title="Project Knowledge Base"
              features={['Local Document Indexing', 'Semantic Search', 'Zoning Code Extraction', 'Private LLM Reasoning']}
              description="Upload PDFs, site analysis, and CAD exports. AI indexes your data locally using LlamaIndex and ChromaDB."
            />
            <SystemCard 
              icon={<Box className="w-10 h-10" />}
              title="Architectural Renderer"
              features={['Stable Diffusion XL', 'ControlNet MLSD', 'Geometry Preservation', 'Zero Latency Passes']}
              description="Convert wireframes and site maquettes into photoreal renders while preserving every edge and curve."
            />
          </div>
        </div>
      </section>

      {/* 4. Workflow Timeline */}
      <section className="py-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center mb-20">
            <h3 className="text-xs font-technical uppercase tracking-[0.5em] opacity-40 mb-6">Execution Path</h3>
            <h2 className="text-center text-4xl font-bold uppercase tracking-widest">Procedural Pipeline</h2>
          </div>
          
          <div className="relative flex flex-col md:flex-row gap-4">
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-draft/20 md:block hidden" />
            <TimelineStep num="01" label="Ingest" desc="Architectural Files" />
            <TimelineStep num="02" label="Parse" desc="Semantic Graph" />
            <TimelineStep num="03" label="Query" desc="Local Core LLM" />
            <TimelineStep num="04" label="Render" desc="Diffusion Engine" />
            <TimelineStep num="05" label="Output" desc="Production Data" />
          </div>
        </div>
      </section>

      {/* 5 & 6. Showcases */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto flex flex-col gap-40">
          <Showcase 
            title="Knowledge Base"
            subtitle="Semantic Retrieval"
            desc="Query complex building codes and project specs. ArchDraft identifies precise clauses within secondary documentation, providing sources and structural advice via Llama-3."
            visual={<KnowledgeVisual />}
          />
          <Showcase 
            title="Rendering Engine"
            subtitle="Diffusion Control"
            reversed
            desc="Preserve spatial integrity. MLSD conditioning ensures straight architectural lines remain intact, layering materials and light through local Stable Diffusion passes."
            visual={<RenderVisual />}
          />
        </div>
      </section>

      {/* 7 & 8. Infrastructure */}
      <section className="py-32 px-6 border-y border-draft/10 bg-blueprint">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <Feature icon={<Cpu />} title="Local GPU" desc="Processes 20+ images/min on-device." />
          <Feature icon={<Shield />} title="Air-Gapped" desc="No project data ever leaves your RAM." />
          <Feature icon={<Zap />} title="CUDA Ops" desc="Optimized for local architectural stacks." />
        </div>
      </section>

      {/* 9. Dashboard Preview */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 className="text-5xl font-bold uppercase tracking-tighter mb-6">A New Command Center.</h2>
          <p className="opacity-60 text-xl max-w-2xl mx-auto italic underline decoration-draft/20 underline-offset-8">
            Experience the OS that understands spatial logic.
          </p>
        </div>
        
        <Reveal>
          <div className="max-w-6xl mx-auto border border-draft p-4 bg-draft/5 relative group cursor-pointer" onClick={onEnter}>
            <div className="aspect-[16/10] bg-blueprint border border-draft/20 relative flex items-center justify-center p-8">
              <div className="grid grid-cols-12 grid-rows-12 gap-4 w-full h-full opacity-40 group-hover:opacity-100 transition-opacity duration-1000">
                <div className="col-span-3 row-span-12 border border-draft/20 p-4 flex flex-col gap-4">
                  <div className="h-4 w-2/3 bg-draft/10" />
                  <div className="h-4 w-1/2 bg-draft/10" />
                  <div className="mt-auto h-20 w-full bg-draft/5" />
                </div>
                <div className="col-span-9 row-span-8 border border-draft/20 flex items-center justify-center relative overflow-hidden">
                   <Box className="w-32 h-32 opacity-20" />
                   <div className="absolute top-4 left-4 text-[8px] font-technical opacity-40">RENDER_SURFACE_ACTIVE</div>
                </div>
                <div className="col-span-6 row-span-4 border border-draft/20" />
                <div className="col-span-3 row-span-4 border border-draft/20" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-blueprint via-transparent border-t border-draft flex items-center justify-center">
                <button className="px-12 py-4 bg-draft text-blueprint font-black uppercase text-xl transition-all hover:scale-110 active:scale-95">
                  Boot System
                </button>
              </div>
            </div>
            <div className="scanline" />
          </div>
        </Reveal>
      </section>

      {/* 10. Technical Stack */}
      <section className="py-32 px-6 border-b border-draft/10">
        <div className="max-w-4xl mx-auto flex flex-col gap-16">
          <h3 className="text-center text-xs font-technical uppercase tracking-[0.5em] opacity-40 underline underline-offset-8">Neural Architecture</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <TechItem label="LLM" val="Llama-3" />
            <TechItem label="Vector" val="ChromaDB" />
            <TechItem label="Diffusion" val="SDXL" />
            <TechItem label="Control" val="MLSD" />
          </div>
        </div>
      </section>

      {/* 11 & 12. Security & Final CTA */}
      <section className="py-32 px-6 bg-draft text-blueprint">
        <div className="max-w-7xl mx-auto text-center flex flex-col items-center gap-12">
          <Shield className="w-20 h-20" />
          <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none">
            Built for <br /> Confidentiality.
          </h2>
          <p className="text-2xl font-medium max-w-3xl opacity-80 decoration-blueprint/20 decoration-2 underline underline-offset-4">
            Zero cloud uploads. Zero data leaks. Your intellectual property stays in your office.
          </p>
          <button
            onClick={onEnter}
            className="mt-8 px-16 py-6 bg-blueprint text-draft font-black uppercase text-2xl tracking-tighter transition-all hover:tracking-widest active:scale-95"
          >
            Start Offline Session
          </button>
        </div>
      </section>

      {/* 13. Footer */}
      <footer className="py-20 px-6 border-t border-draft/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold uppercase tracking-tighter italic">ArchDraft AI</h2>
            <p className="text-xs opacity-40 max-w-xs uppercase leading-loose font-technical">
              A private intelligence layer for the built environment. <br />
              Generated via Local Kernel v1.0.42.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-16">
            <FooterCol title="System" links={['Models', 'Rendering', 'Indexing', 'GPU Stats']} />
            <FooterCol title="Protocol" links={['Security', 'Offline Deployment', 'Zoning Lib', 'Documentation']} />
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-draft/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.4em] opacity-20">
          <span>&copy; 2026 ARCHDRAFT SYSTEMS</span>
          <span className="flex items-center gap-4">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            CORE ONLINE
          </span>
        </div>
      </footer>
    </div>
  );
}

function Reveal({ children, delay = 0 }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true }}
    >
      {children}
    </motion.div>
  );
}

function Stat({ label, value, sub }: any) {
  return (
    <div className="flex flex-col gap-1 border-l-2 border-draft/10 pl-6 h-full justify-center">
      <span className="text-[10px] font-technical uppercase tracking-widest opacity-40">{label}</span>
      <span className="text-4xl font-black">{value}</span>
      <span className="text-[10px] font-technical uppercase tracking-widest opacity-20">{sub}</span>
    </div>
  );
}

function SystemCard({ icon, title, features, description }: any) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="border border-draft/10 p-12 bg-white/2 flex flex-col gap-8 transition-colors hover:border-draft/30"
    >
      <div className="p-4 border border-draft/20 w-fit">{icon}</div>
      <div className="flex flex-col gap-4">
        <h3 className="text-4xl font-bold uppercase tracking-tight italic">{title}</h3>
        <p className="opacity-50 text-lg">{description}</p>
      </div>
      <div className="flex flex-wrap gap-2 mt-4">
        {features.map((f: any) => (
          <span key={f} className="px-3 py-1 border border-draft/10 text-[10px] uppercase font-technical opacity-60">
            {f}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function TimelineStep({ num, label, desc }: any) {
  return (
    <div className="flex-1 flex flex-col items-center gap-4 relative z-10 text-center">
      <div className="w-12 h-12 bg-blueprint border border-draft flex items-center justify-center font-technical font-bold text-xs">
        {num}
      </div>
      <div className="flex flex-col">
        <span className="text-xs font-technical uppercase tracking-widest">{label}</span>
        <span className="text-[10px] opacity-40 uppercase tracking-widest">{desc}</span>
      </div>
    </div>
  );
}

function Showcase({ title, subtitle, desc, visual, reversed, links }: any) {
  return (
    <div className={`flex flex-col ${reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-24 items-center`}>
      <div className="flex-1 flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-technical uppercase tracking-[0.4em] opacity-40 italic">{subtitle}</span>
          <h3 className="text-6xl font-bold uppercase tracking-tighter">{title}</h3>
        </div>
        <p className="text-xl opacity-60 leading-relaxed font-light">{desc}</p>
        <button className="flex items-center gap-4 text-xs font-technical uppercase tracking-widest hover:gap-6 transition-all border-b border-draft w-fit pb-2">
          Explore Protocol <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      <div className="flex-1 w-full aspect-video glass-panel border border-draft/20 relative overflow-hidden flex items-center justify-center">
        {visual}
        <div className="scanline" />
      </div>
    </div>
  );
}

function KnowledgeVisual() {
  return (
    <div className="flex flex-col gap-4 w-2/3">
      {[1, 2, 3].map(i => (
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ delay: i * 0.2 }}
          key={i} 
          className="h-10 border border-draft/20 bg-draft/5 flex items-center px-4 gap-4"
        >
          <Grid className="w-4 h-4 opacity-20" />
          <div className={`h-1 bg-draft/${i * 10} w-${i === 1 ? '3/4' : i === 2 ? '1/2' : 'full'}`} />
        </motion.div>
      ))}
      <div className="mt-4 p-4 border border-draft/20 bg-draft/5">
        <Terminal className="w-4 h-4 mb-2 opacity-40" />
        <div className="h-1 w-1/4 bg-draft" />
      </div>
    </div>
  );
}

function RenderVisual() {
  return (
    <div className="relative w-2/3 h-2/3 border border-draft/20 flex items-center justify-center group">
       <Hexagon className="w-40 h-40 opacity-10 animate-spin-slow" />
       <div className="absolute inset-0 flex items-center justify-center">
          <motion.div 
            animate={{ opacity: [0.1, 0.5, 0.1] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="w-20 h-20 border-2 border-draft flex items-center justify-center rotate-45"
          >
            <div className="w-4 h-4 bg-draft" />
          </motion.div>
       </div>
    </div>
  );
}

function Feature({ icon, title, desc }: any) {
  return (
    <div className="p-10 border border-white/10 flex flex-col items-center text-center gap-6 group hover:border-draft/30 transition-colors">
      <div className="p-4 bg-white/5 transition-colors group-hover:bg-draft group-hover:text-blueprint">
        {icon}
      </div>
      <div className="flex flex-col gap-2">
        <h4 className="text-xl font-bold uppercase">{title}</h4>
        <p className="text-sm opacity-40 font-technical leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

function TechItem({ label, val }: any) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[8px] font-technical uppercase tracking-[0.5em] opacity-30">{label}</span>
      <span className="text-xl font-bold uppercase italic tracking-tighter">{val}</span>
    </div>
  );
}

function FooterCol({ title, links }: any) {
  return (
    <div className="flex flex-col gap-6">
      <h4 className="text-[10px] font-technical uppercase tracking-[0.4em] opacity-40 border-b border-white/10 pb-2">{title}</h4>
      <div className="flex flex-col gap-3">
        {links.map((l: any) => (
          <a key={l} href="#" className="text-sm opacity-60 hover:opacity-100 transition-opacity uppercase tracking-widest">{l}</a>
        ))}
      </div>
    </div>
  );
}
