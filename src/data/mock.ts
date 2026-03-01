export interface User {
  id: string;
  name: string;
  avatar: string;
  role: 'student' | 'teacher' | 'moderator';
}

export interface Answer {
  id: string;
  content: string;
  author: User;
  createdAt: string;
  votes: number;
  isAccepted: boolean;
}

export interface Question {
  id: string;
  title: string;
  content: string;
  author: User;
  createdAt: string;
  tags: string[];
  votes: number;
  views: number;
  answers: Answer[];
}

export interface Resource {
  id: string;
  title: string;
  type: 'pdf' | 'video' | 'article';
  url: string;
  description: string;
  author: User;
  createdAt: string;
  downloads: number;
}

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Yan Porto', avatar: 'YP', role: 'student' },
  { id: 'u2', name: 'Maria Silva', avatar: 'MS', role: 'teacher' },
  { id: 'u3', name: 'João Santos', avatar: 'JS', role: 'student' },
];

export const MOCK_QUESTIONS: Question[] = [
  {
    id: 'q1',
    title: 'Como resolver integrais por partes?',
    content: 'Estou com dificuldade em entender quando usar a integração por partes e como escolher u e dv. Alguém pode explicar com um exemplo simples?',
    author: MOCK_USERS[0],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    tags: ['Cálculo', 'Integrais'],
    votes: 15,
    views: 124,
    answers: [
      {
        id: 'a1',
        content: 'A regra básica é LIATE: Logarítmica, Inversa Trigonométrica, Algébrica, Trigonométrica, Exponencial. Escolha u seguindo essa ordem de prioridade.',
        author: MOCK_USERS[1],
        createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
        votes: 8,
        isAccepted: true,
      }
    ]
  },
  {
    id: 'q2',
    title: 'Dúvida sobre autovalores e autovetores',
    content: 'Qual a interpretação geométrica de um autovetor? Entendo a conta, mas não visualizo o conceito.',
    author: MOCK_USERS[2],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    tags: ['Álgebra Linear', 'Matrizes'],
    votes: 23,
    views: 450,
    answers: []
  },
  {
    id: 'q3',
    title: 'Limite fundamental trigonométrico',
    content: 'Como provar que o limite de sin(x)/x quando x tende a 0 é 1?',
    author: MOCK_USERS[0],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
    tags: ['Cálculo', 'Limites'],
    votes: 10,
    views: 89,
    answers: []
  }
];

export const MOCK_RESOURCES: Resource[] = [
  {
    id: 'r1',
    title: 'Lista de Exercícios - Derivadas',
    type: 'pdf',
    url: '#',
    description: '50 exercícios resolvidos de derivadas, do básico ao avançado.',
    author: MOCK_USERS[1],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    downloads: 342
  },
  {
    id: 'r2',
    title: 'Introdução à Topologia',
    type: 'video',
    url: '#',
    description: 'Aula introdutória sobre espaços topológicos e conjuntos abertos.',
    author: MOCK_USERS[1],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
    downloads: 1205
  }
];
