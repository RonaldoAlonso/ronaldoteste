import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { TemplatesPage } from './pages/TemplatesPage';
import { GerarContratoPage } from './pages/GerarContratoPage';
import { ContratosGeradosPage } from './pages/ContratosGeradosPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<TemplatesPage />} />
          <Route path="/gerar" element={<GerarContratoPage />} />
          <Route path="/contratos" element={<ContratosGeradosPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
