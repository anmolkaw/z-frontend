import { useEffect } from 'react';
import DashboardPage from './pages/DashboardPage';
import { useFinanceStore } from './store/financeStore';

function App() {
  const isDarkMode = useFinanceStore((state) => state.isDarkMode);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  return <DashboardPage />;
}

export default App;
