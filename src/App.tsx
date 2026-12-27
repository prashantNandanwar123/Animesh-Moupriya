import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { WeddingPage } from './pages/WeddingPage';
import { AdminPage } from './pages/AdminPage';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<WeddingPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<WeddingPage />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
