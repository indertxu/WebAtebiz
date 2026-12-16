import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import ScrollToTop from './components/ScrollToTop';
import PrivacyNotice from './components/PrivacyNotice';
import { I18nProvider } from './lib/i18n';
// Add page imports here
import Home from './pages/Home';
import Productos from './pages/Productos';
import Velocidad from './pages/Velocidad';
import Empresa from './pages/Empresa';
import Contacto from './pages/Contacto';
import LegalHub from './pages/LegalHub';
import SiteLayout from '@/components/atebiz/SiteLayout';

// Web pública: no depende del login de Base44. Antes, un token antiguo guardado
// en el navegador (de otra app Base44 en el mismo puerto) dejaba la página en blanco.
const AuthenticatedApp = () => {
  // Render the main app
  return (
    <Routes>
      {/* Add your page Route elements here */}
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/velocidad" element={<Velocidad />} />
        <Route path="/empresa" element={<Empresa />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/legal" element={<LegalHub />} />
        <Route path="/legal/:lang" element={<LegalHub />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};


function App() {

  return (
    <I18nProvider>
        <QueryClientProvider client={queryClientInstance}>
          <Router>
            <ScrollToTop />
            <AuthenticatedApp />
            <PrivacyNotice />
          </Router>
          <Toaster />
        </QueryClientProvider>
    </I18nProvider>
  )
}

export default App