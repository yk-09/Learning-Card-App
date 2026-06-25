import { Routes, Route } from 'react-router-dom';

import HomePage from './pages/HomePage';
// import VaultPage from './pages/VaultPage';
// import CreatePage from './pages/CreatePage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      {/* <Route path="/vault" element={<VaultPage />} />
      <Route path="/create" element={<CreatePage />} /> */}
    </Routes>
  );
}