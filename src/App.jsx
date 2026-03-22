import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import ModelsPage from './pages/ModelsPage';
import DatasetsPage from './pages/DatasetsPage';
import SpacesPage from './pages/SpacesPage';
import GenericPage from './pages/GenericPage';
import ChatbotPage from './pages/ChatbotPage';
import AuthPage from './pages/AuthPage';

function MainApp() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/';

  return (
    <div className={isAuthPage ? "" : "app-container"}>
      {!isAuthPage && <Navbar />}
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/models" element={<ModelsPage />} />
        <Route path="/chat/:org/:model" element={<ChatbotPage />} />
        <Route path="/chat/:model" element={<ChatbotPage />} />
        <Route path="/datasets" element={<DatasetsPage />} />
        <Route path="/spaces" element={<SpacesPage />} />
        <Route path="/docs" element={<GenericPage title="Documentation" description="Build, train, and deploy next generation machine learning models using our industry leading APIs and open source libraries." />} />
        <Route path="/solutions" element={<GenericPage title="Enterprise Solutions" description="Accelerate your organization's AI adoption with Hugging Face Enterprise. Secure, fast, and fully managed infrastructure." />} />
        <Route path="/pricing" element={<GenericPage title="Pricing" description="Start building for free with access to 1 million+ models, datasets, and Spaces. Scale your AI needs with PRO and Enterprise plans." />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <MainApp />
    </Router>
  );
}

export default App;
