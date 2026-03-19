import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { FinanceProvider } from './context/FinanceContext';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Goal from './pages/Goal';
import './index.css';

export default function App() {
  return (
    <BrowserRouter>
      <FinanceProvider>
        <div style={{ display: 'flex', minHeight: '100vh' }}>
          <Sidebar />
          <div style={{ flex: 1, minWidth: 0 }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/transactions" element={<Transactions />} />
              <Route path="/goal" element={<Goal />} />
            </Routes>
          </div>
        </div>
      </FinanceProvider>
    </BrowserRouter>
  );
}
