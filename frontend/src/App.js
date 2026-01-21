import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import FAQPage from './pages/FAQPage';
import AboutPage from './pages/AboutPage';
import WelcomePage from './pages/WelcomePage';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import EngagementPriority from './pages/EngagementPriority';
import DeepAnalysist from './pages/DeepAnalysist';
import DeepAnalysist2 from './pages/DeepAnalysist2';
import ValidationBPMA from './pages/ValidationBPMA';
import { DataProvider } from './context/DataContext';
import ValidationKKKS from './pages/ValidationKKKS';
function App() {
  return (
    <BrowserRouter>
     <DataProvider> 
      <Navbar />
      <Routes>
        {/* Halaman login: tidak perlu dilindungi */}
        <Route path="/" element={<LoginPage />} />

        {/* Halaman yang dilindungi login */}
        <Route path="/welcome" element={<ProtectedRoute><WelcomePage /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/faq" element={<ProtectedRoute><FAQPage /></ProtectedRoute>} />
        <Route path="/about" element={<ProtectedRoute><AboutPage /></ProtectedRoute>} />
        <Route path="/engagement-priority/:id" element={<EngagementPriority />} />
        {/* <Route path="/deep-analysist" element={<DeepAnalysist />} /> */}
        <Route path="/deep-analysist/:id" element={<DeepAnalysist />} />
            <Route path="/deep-analysist2/:id" element={<DeepAnalysist2 />} />
              <Route path="/validation/bpma" element={<ValidationBPMA />} />
              <Route path="/validation/kkks" element={<ValidationKKKS />} />
      </Routes>
      </DataProvider>
    </BrowserRouter>
  );
}

export default App;
