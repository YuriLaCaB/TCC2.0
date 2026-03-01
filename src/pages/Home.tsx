import { Link } from 'react-router-dom';
import { 
  MessageSquare, 
  BookOpen, 
  TrendingUp, 
  ArrowRight,
  Clock,
  ThumbsUp
} from 'lucide-react';
import { MOCK_QUESTIONS } from '@/data/mock';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export function Home() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-3xl p-8 text-white shadow-lg overflow-hidden relative">
        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Bem-vindo ao MathFlow!</h1>
          <p className="text-indigo-100 max-w-xl mb-8 text-lg">
            Sua comunidade para aprender, discutir e resolver problemas matemáticos complexos juntos.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link 
              to="/forum" 
              className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-semibold hover:bg-indigo-50 transition-colors shadow-sm"
            >
              Explorar Fórum
            </Link>
            <Link 
              to="/resources" 
              className="bg-indigo-500/30 backdrop-blur-sm text-white border border-white/20 px-6 py-3 rounded-xl font-semibold hover:bg-indigo-500/40 transition-colors"
            >
              Ver Recursos
            </Link>
          </div>
        </div>
        
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-900/20 rounded-full blur-2xl translate-y-1/3 -translate-x-1/4"></div>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Perguntas Ativas', value: '1,240', icon: MessageSquare, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Recursos Disponíveis', value: '350+', icon: BookOpen, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Membros Online', value: '85', icon: TrendingUp, color: 'text-violet-600', bg: 'bg-violet-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className={`p-3 rounded-xl ${stat.bg}`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Questions */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900">Discussões Recentes</h2>
          <Link to="/forum" className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
            Ver tudo <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid gap-4">
          {MOCK_QUESTIONS.map((question) => (
            <Link 
              key={question.id} 
              to={`/forum/${question.id}`}
              className="block bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors mb-2">
                    {question.title}
                  </h3>
                  <p className="text-slate-500 text-sm line-clamp-2 mb-4">
                    {question.content}
                  </p>
                  
                  <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
                    <div className="flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-[10px]">
                        {question.author.avatar}
                      </div>
                      <span className="text-slate-600">{question.author.name}</span>
                    </div>
                    <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{formatDistanceToNow(new Date(question.createdAt), { addSuffix: true, locale: ptBR })}</span>
                    </div>
                    <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                    <div className="flex items-center gap-1 text-emerald-600">
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{question.votes} votos</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col gap-2 shrink-0">
                  {question.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-medium text-center">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
