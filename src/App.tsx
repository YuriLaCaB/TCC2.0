import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Forum } from './pages/Forum';
import { QuestionDetail } from './pages/QuestionDetail';
import { Resources } from './pages/Resources';
import { Calculator } from './pages/Calculator';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/forum" element={<Forum />} />
          <Route path="/forum/:id" element={<QuestionDetail />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}
