import { Routes, Route } from 'react-router-dom';
import Scene from './components/scena';
import Dashboard from './pages/Dashboard';
import DashboardHome from './pages/DashboardHome';
import HotspotManager from './pages/HotspotManager';
import ContentManager from './pages/ContentManager';
import Preview from './pages/Preview';
import './styles/index.css';
import './styles/dashboard.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Scene />} />
      <Route path="/debug" element={<DashboardHome />} />

    </Routes>
  );
}

export default App;
