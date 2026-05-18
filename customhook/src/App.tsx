import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Tenants from './pages/Tenants';
import Candidates from './pages/Candidates';
import JobsList from './pages/JobsList';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Sidebar />
        <div className="main-content">
          <Header />
          <div className="content-area">
            <Routes>
              <Route path="/" element={<Navigate to="/tenants" replace />} />
              <Route path="/tenants" element={<Tenants />} />
              <Route path="/candidates" element={<Candidates />} />
              <Route path="/jobs" element={<JobsList />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;

