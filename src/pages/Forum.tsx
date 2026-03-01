import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  MessageSquare, 
  ThumbsUp, 
  Eye, 
  Clock 
} from 'lucide-react';
import { MOCK_QUESTIONS } from '@/data/mock';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { cn } from '@/lib/utils';

export function Forum() {
  const [filter, setFilter] = useState('recent'); // recent, popular, unanswered

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Fórum de Discussão</h1>
          <p className="text-slate-500 mt-1">Tire dúvidas, compartilhe conhecimento e aprenda junto.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-sm">
          Fazer Pergunta
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          {[
            { id: 'recent', label: 'Mais Recentes' },
            { id: 'popular', label: 'Populares' },
            { id: 'unanswered', label: 'Sem Resposta' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors",
                filter === f.id 
                  ? "bg-indigo-50 text-indigo-700" 
                  : "text-slate-600 hover:bg-slate-50"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Filtrar por tags..." 
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          />
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {MOCK_QUESTIONS.map((question) => (
          <Link 
            key={question.id} 
            to={`/forum/${question.id}`}
            className="block bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all group"
          >
            <div className="flex gap-4 md:gap-6">
              {/* Stats Column */}
              <div className="hidden md:flex flex-col gap-3 items-center min-w-[60px] text-xs font-medium text-slate-500">
                <div className="flex flex-col items-center gap-1">
                  <span className="text-lg font-bold text-slate-700">{question.votes}</span>
                  <span>votos</span>
                </div>
                <div className={cn(
                  "flex flex-col items-center gap-1 px-2 py-1 rounded-lg w-full",
                  question.answers.length > 0 ? "bg-emerald-50 text-emerald-700" : "bg-slate-50"
                )}>
                  <span className="text-lg font-bold">{question.answers.length}</span>
                  <span>respostas</span>
                </div>
                <div className="flex flex-col items-center gap-1 text-slate-400">
                  <span>{question.views}</span>
                  <span>views</span>
                </div>
              </div>

              {/* Content Column */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
                    {question.title}
                  </h3>
                  <div className="flex gap-2 shrink-0">
                    {question.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-wide">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-slate-500 text-sm line-clamp-2 mb-4">
                  {question.content}
                </p>

                <div className="flex items-center justify-between text-xs text-slate-400 font-medium border-t border-slate-50 pt-4 mt-2">
                  <div className="flex items-center gap-4 md:hidden">
                    <span className="flex items-center gap-1"><ThumbsUp className="w-3 h-3" /> {question.votes}</span>
                    <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" /> {question.answers.length}</span>
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {question.views}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 ml-auto">
                    <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-[10px]">
                      {question.author.avatar}
                    </div>
                    <span className="text-indigo-600 hover:underline cursor-pointer">{question.author.name}</span>
                    <span className="text-slate-300">•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatDistanceToNow(new Date(question.createdAt), { addSuffix: true, locale: ptBR })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
