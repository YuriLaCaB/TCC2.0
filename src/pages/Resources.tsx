import { 
  FileText, 
  Video, 
  Download, 
  Search,
  BookOpen
} from 'lucide-react';
import { MOCK_RESOURCES } from '@/data/mock';
import { cn } from '@/lib/utils';

export function Resources() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Biblioteca de Recursos</h1>
          <p className="text-slate-500 mt-1">Materiais de estudo curados pela comunidade.</p>
        </div>
        
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Buscar materiais..." 
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
          />
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Listas de Exercícios', count: 120, icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Videoaulas', count: 45, icon: Video, color: 'text-red-600', bg: 'bg-red-50' },
          { label: 'Artigos', count: 89, icon: BookOpen, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Provas Antigas', count: 230, icon: FileText, color: 'text-amber-600', bg: 'bg-amber-50' },
        ].map((cat, i) => (
          <button key={i} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all text-left group">
            <div className={`w-10 h-10 rounded-lg ${cat.bg} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
              <cat.icon className={`w-5 h-5 ${cat.color}`} />
            </div>
            <p className="font-semibold text-slate-900">{cat.label}</p>
            <p className="text-xs text-slate-500">{cat.count} materiais</p>
          </button>
        ))}
      </div>

      {/* Resources List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">Adicionados Recentemente</h2>
        </div>
        
        <div className="divide-y divide-slate-100">
          {MOCK_RESOURCES.map((resource) => (
            <div key={resource.id} className="p-6 hover:bg-slate-50 transition-colors flex items-start gap-4 group">
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                resource.type === 'pdf' ? "bg-red-50 text-red-600" : 
                resource.type === 'video' ? "bg-blue-50 text-blue-600" : "bg-emerald-50 text-emerald-600"
              )}>
                {resource.type === 'pdf' ? <FileText className="w-6 h-6" /> : 
                 resource.type === 'video' ? <Video className="w-6 h-6" /> : <BookOpen className="w-6 h-6" />}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-base font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {resource.title}
                  </h3>
                  <span className="text-xs font-medium px-2 py-1 rounded-md bg-slate-100 text-slate-600 uppercase">
                    {resource.type}
                  </span>
                </div>
                
                <p className="text-sm text-slate-500 mb-3 line-clamp-1">
                  {resource.description}
                </p>
                
                <div className="flex items-center gap-4 text-xs text-slate-400">
                  <span>Por {resource.author.name}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                  <span className="flex items-center gap-1">
                    <Download className="w-3 h-3" /> {resource.downloads} downloads
                  </span>
                </div>
              </div>
              
              <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
                <Download className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
