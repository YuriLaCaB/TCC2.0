import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  ThumbsUp, 
  MessageSquare, 
  Share2, 
  MoreHorizontal,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { MOCK_QUESTIONS } from '@/data/mock';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import ReactMarkdown from 'react-markdown';

export function QuestionDetail() {
  const { id } = useParams();
  const question = MOCK_QUESTIONS.find(q => q.id === id);

  if (!question) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-slate-800">Pergunta não encontrada</h2>
        <Link to="/forum" className="text-indigo-600 hover:underline mt-4 inline-block">
          Voltar para o fórum
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Link to="/forum" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600 mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Voltar para o fórum
      </Link>

      {/* Question Header */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 leading-tight">
          {question.title}
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 border-b border-slate-200 pb-6">
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            Postado {formatDistanceToNow(new Date(question.createdAt), { addSuffix: true, locale: ptBR })}
          </span>
          <span className="text-slate-300">•</span>
          <span>Visualizado {question.views} vezes</span>
          <span className="text-slate-300">•</span>
          <div className="flex gap-2">
            {question.tags.map(tag => (
              <span key={tag} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-xs font-medium">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Voting Sidebar (Desktop) */}
        <div className="hidden md:flex flex-col items-center gap-4">
          <button className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-indigo-600 transition-colors">
            <ThumbsUp className="w-6 h-6" />
          </button>
          <span className="text-xl font-bold text-slate-700">{question.votes}</span>
          <button className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-red-600 transition-colors rotate-180">
            <ThumbsUp className="w-6 h-6" />
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Question Body */}
          <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm mb-8">
            <div className="prose prose-slate max-w-none mb-8">
              <ReactMarkdown>{question.content}</ReactMarkdown>
            </div>
            
            <div className="flex items-center justify-between pt-6 border-t border-slate-100">
              <div className="flex gap-4">
                <button className="text-slate-400 hover:text-slate-600 text-sm font-medium flex items-center gap-2">
                  <Share2 className="w-4 h-4" /> Compartilhar
                </button>
                <button className="text-slate-400 hover:text-slate-600 text-sm font-medium flex items-center gap-2">
                  <MoreHorizontal className="w-4 h-4" /> Mais
                </button>
              </div>
              
              <div className="bg-indigo-50 p-3 rounded-xl flex items-center gap-3 min-w-[200px]">
                <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold shrink-0">
                  {question.author.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-500 mb-0.5">Perguntado por</p>
                  <p className="text-sm font-semibold text-indigo-900 truncate">{question.author.name}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Answers Section */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              {question.answers.length} Respostas
            </h2>

            <div className="space-y-6">
              {question.answers.map((answer) => (
                <div key={answer.id} className={cn(
                  "bg-white p-6 md:p-8 rounded-2xl border shadow-sm relative overflow-hidden",
                  answer.isAccepted ? "border-emerald-200 ring-1 ring-emerald-100" : "border-slate-200"
                )}>
                  {answer.isAccepted && (
                    <div className="absolute top-0 right-0 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-bl-xl text-xs font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Solução Aceita
                    </div>
                  )}
                  
                  <div className="prose prose-slate max-w-none mb-6">
                    <ReactMarkdown>{answer.content}</ReactMarkdown>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-4 text-slate-500">
                      <button className="flex items-center gap-1 hover:text-indigo-600 transition-colors">
                        <ThumbsUp className="w-4 h-4" />
                        <span>{answer.votes}</span>
                      </button>
                      <span className="text-slate-300">|</span>
                      <span>{formatDistanceToNow(new Date(answer.createdAt), { addSuffix: true, locale: ptBR })}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 text-xs font-bold">
                        {answer.author.avatar}
                      </div>
                      <span className="font-medium text-slate-700">{answer.author.name}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add Answer Form */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Sua Resposta</h3>
            <textarea 
              className="w-full h-32 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none mb-4"
              placeholder="Escreva sua resposta aqui... (Markdown suportado)"
            ></textarea>
            <div className="flex justify-end">
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-medium transition-colors shadow-sm">
                Postar Resposta
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
