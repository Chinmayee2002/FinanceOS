import { BrowserRouter } from 'react-router-dom';
import { AppStateProvider } from './hooks/useAppState.jsx';
import AppRoutes from './routes/AppRoutes.jsx';

function App() {
  return (
    <BrowserRouter>
      <AppStateProvider>
        <AppRoutes />
      </AppStateProvider>
    </BrowserRouter>
  );
}

export default App;
