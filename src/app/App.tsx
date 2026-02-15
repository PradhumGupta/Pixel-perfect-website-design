import Dashboard, { DashboardProvider } from "./pages/Dashboard";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import {Routes, Route, useLocation} from "react-router-dom"
import SignupPage from "./pages/SignupPage";
import { useEffect, useState } from "react";

export default function App() {  
  const [view, setView] = useState<string>('dashboard');
  const { pathname } = useLocation();

  useEffect(() => {
    if(pathname) {
      setView(pathname.slice(1));
    }
  }, [pathname]);
  
  return (
    <DashboardProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={ <SignupPage /> } />
        <Route path="/login" element={ <LoginPage /> } />
        <Route path="/dashboard" element={ <Dashboard view={view} setView={setView} />} />
        <Route path="/users" element={<Dashboard view={view} setView={setView} />} />
        <Route path="/settings" element={ <Dashboard view={view} setView={setView} /> } />
      </Routes>
    </DashboardProvider>
  );
}
