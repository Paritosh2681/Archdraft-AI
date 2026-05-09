import { useState, useRef } from 'react';
import { Upload, Send, File, Loader2 } from 'lucide-react';

export default function RAGTab() {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([]);
  const [input, setInput] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [files, setFiles] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = () => {
    setIsUploading(true);
    // Simulate back-end processing
    setTimeout(() => {
      setFiles(prev => [...prev, `document_${prev.length + 1}.pdf`]);
      setIsUploading(false);
    }, 2000);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessages = [...messages, { role: 'user' as const, text: input }];
    setMessages(newMessages);
    setInput('');
    
    // Simulate AI response from local Ollama
    setTimeout(() => {
      setMessages([...newMessages, { 
        role: 'ai', 
        text: "Based on the uploaded architectural specifications, the structural load on the primary beam is calculated at 450kN/m. This complies with Eurocode 3 standards for the specified concrete grade." 
      }]);
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
      <div className="md:col-span-1 border border-draft p-6 flex flex-col gap-6">
        <h3 className="text-xl font-bold uppercase tracking-tight border-b border-draft pb-4">Knowledge Sources</h3>
        
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-draft/30 p-8 flex flex-col items-center justify-center gap-4 cursor-pointer hover:border-draft transition-all group"
        >
          <Upload className="w-10 h-10 opacity-30 group-hover:opacity-100" />
          <span className="text-sm font-bold uppercase tracking-widest text-center">
            {isUploading ? <Loader2 className="animate-spin" /> : 'Drag & Drop Specifications'}
          </span>
          <input type="file" ref={fileInputRef} className="hidden" multiple onChange={handleUpload} />
        </div>

        <div className="flex flex-col gap-2">
          {files.map((f, i) => (
            <div key={i} className="flex items-center gap-3 p-3 bg-draft text-blueprint font-medium">
              <File className="w-4 h-4" />
              <span className="text-xs truncate">{f}</span>
            </div>
          ))}
          {files.length === 0 && <span className="text-xs opacity-30 italic">No files indexed yet.</span>}
        </div>
      </div>

      <div className="md:col-span-2 border border-draft flex flex-col h-[600px]">
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          {messages.length === 0 && (
            <div className="flex-1 flex flex-col items-center justify-center opacity-20 gap-4">
              <File className="w-16 h-16" />
              <p className="text-sm font-bold uppercase tracking-widest">Query indexed documents via Llama-3 (Local)</p>
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-4 text-sm leading-relaxed ${
                m.role === 'user' ? 'bg-draft text-blueprint font-bold' : 'border border-draft'
              }`}>
                {m.text}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-draft p-4 flex gap-4">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="TYPE_SYSTEM_QUERY..."
            className="flex-1 bg-transparent border-b border-draft/30 focus:border-draft outline-none px-2 py-2 uppercase font-medium tracking-tight"
          />
          <button 
            onClick={handleSend}
            className="p-3 bg-draft text-blueprint hover:scale-105 transition-transform"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
