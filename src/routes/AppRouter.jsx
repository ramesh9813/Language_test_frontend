import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LogIn from '../pages/authentication/LogIn';
import Dashboard from '../pages/Dashboard/Dashboard';
import Apps from '../Apps';
import ProtectedRoute from './ProtectedRoute';
import HomeContent from '../pages/HomeContent/HomeContent';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LogIn />} />
        <Route path="/forgot-password" element={<LogIn />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<Apps />}>
            <Route index element={<HomeContent />} />
            <Route path="app" element={<HomeContent />} />
            <Route path="dashboard" element={<Dashboard />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
