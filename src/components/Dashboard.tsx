import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, FileText, Box, ArrowLeft, 
  Settings, User, Bell, Search, Hexagon, 
  Database, Activity, Cpu, Globe, Power
} from 'lucide-react';
import RAGTab from './Tabs/RAGTab';
import RenderTab from './Tabs/RenderTab';

export default function Dashboard({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<'rag' | 'render'>('rag');

  return (
    <div className="min-h-screen bg-blueprint flex overflow-hidden selection:bg-draft selection:text-blueprint">
      {/* Sidebar Navigation */}
      <aside className="w-20 lg:w-64 border-r border-draft/10 flex flex-col bg-draft/2 relative">
        <div className="p-6 flex items-center gap-4 border-b border-draft/10 mb-8">
          <div className="w-10 h-10 border border-draft flex items-center justify-center shrink-0">
            <Hexagon className="w-6 h-6" />
          </div>
          <span className="hidden lg:block text-xl font-black uppercase tracking-tighter italic">ArchDraft</span>
        </div>

        <nav className="flex-1 px-4 flex flex-col gap-2">
          <SidebarItem 
            active={activeTab === 'rag'} 
            onClick={() => setActiveTab('rag')}
            icon={<Database className="w-5 h-5" />} 
            label="Knowledge Base" 
          />
          <SidebarItem 
            active={activeTab === 'render'} 
            onClick={() => setActiveTab('render')}
            icon={<Box className="w-5 h-5" />} 
            label="Render Engine" 
          />
          <div className="h-[1px] bg-draft/10 my-4" />
          <SidebarItem icon={<Globe className="w-5 h-5" />} label="Project Map" disabled />
          <SidebarItem icon={<Settings className="w-5 h-5" />} label="System Prefs" disabled />
        </nav>

        <div className="p-4 border-t border-draft/10">
          <button 
            onClick={onBack}
            className="w-full flex items-center gap-4 p-3 hover:bg-draft/10 transition-colors uppercase font-technical text-[10px] tracking-widest opacity-60 hover:opacity-100"
          >
            <Power className="w-4 h-4 text-red-500" />
            <span className="hidden lg:block">Shut Down Session</span>
          </button>
        </div>
      </aside>

      {/* Main Context Area */}
      <div className="flex-1 flex flex-col relative">
        {/* Top Control Bar */}
        <header className="h-20 border-b border-draft/10 flex items-center justify-between px-8 bg-blueprint/50 backdrop-blur-xl sticky top-0 z-10">
          <div className="flex items-center gap-6">
            <h2 className="text-sm font-technical uppercase tracking-[0.4em] opacity-40">
              Active Module // {activeTab === 'rag' ? 'PROJECT_KNOWLEDGE_BASE' : 'ARCHITECTURAL_RENDERER'}
            </h2>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-8 relative">
           <div className="blueprint-grid absolute inset-0 opacity-10 pointer-events-none" />
           <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10"
            >
              <div className="mb-12 flex flex-col gap-2">
                 <h1 className="text-5xl font-black uppercase tracking-tighter">
                   {activeTab === 'rag' ? 'Project Intelligence' : 'Structure Render'}
                 </h1>
                 <p className="text-sm font-technical uppercase tracking-widest opacity-40 italic">
                   {activeTab === 'rag' ? 'Local Semantic Index // v2.0-Offline' : 'Geometry-Preserving Synthesis // MLSD-Conditioned'}
                 </p>
              </div>
              {activeTab === 'rag' ? <RAGTab /> : <RenderTab />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* System Footer Overlay */}
        <div className="h-8 border-t border-draft/10 px-8 flex items-center justify-between text-[8px] font-technical uppercase tracking-[0.5em] opacity-30 pointer-events-none">
          <span>Kernel ID: 0xF4F6F9-LOCAL</span>
          <span className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
            Neural Link Active
          </span>
        </div>
      </div>
    </div>
  );
}

function SidebarItem({ active, onClick, icon, label, disabled }: any) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        flex items-center gap-4 p-4 transition-all group relative
        ${active ? 'bg-draft text-blueprint' : 'hover:bg-draft/5 opacity-40 hover:opacity-100'}
        ${disabled ? 'cursor-not-allowed opacity-10 grayscale' : 'cursor-pointer'}
      `}
    >
      <div className="shrink-0">{icon}</div>
      <span className="hidden lg:block text-xs font-bold uppercase tracking-widest">{label}</span>
      {active && (
        <motion.div 
          layoutId="sidebar-active"
          className="absolute left-0 top-0 bottom-0 w-1 bg-draft lg:bg-transparent" 
        />
      )}
    </button>
  );
}

function StatusIndicator({ icon, label, val }: any) {
  return (
    <div className="flex items-center gap-3">
      <div className="opacity-20">{icon}</div>
      <div className="flex flex-col">
        <span className="text-[8px] font-technical uppercase tracking-widest opacity-40">{label}</span>
        <span className="text-xs font-bold font-technical">{val}</span>
      </div>
    </div>
  );
}
