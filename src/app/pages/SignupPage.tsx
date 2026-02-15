import React from 'react';
import svgPaths from "../../imports/svg-7s7k491406";
import { useDashboard } from './Dashboard';
import { useNavigate } from 'react-router';

const SignupPage = () => {
  const { profile, setProfile } = useDashboard();
  const navigate = useNavigate();
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Logging in with:', profile);
    if(profile.email && profile.password) {
        localStorage.setItem("loggedIn", profile.email);
    }
    if(localStorage.getItem("loggedIn")) {
      navigate('/dashboard')
    } else {
        console.log('failed to logged in ..')
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-purple-500/30">
      <div className="fixed top-20 right-0 w-[400px] h-[400px] bg-purple-600/10 blur-[120px] rounded-full -z-10" />
      <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-pink-600/5 blur-[150px] rounded-full -z-10" />
      <nav className="flex justify-between items-center py-10 max-w-7xl mx-auto">
        <div className="w-24 md:w-32 h-auto">
          <svg className="w-full h-auto" fill="none" preserveAspectRatio="xMidYMid meet" viewBox="0 0 131.979 33.8426">
            <g id="Group 127">
              <g id="Squid">
                <path d={svgPaths.p57b3400} fill="white" />
                <path d={svgPaths.p14ec3fc0} fill="white" />
                <path d={svgPaths.pcbcae00} fill="white" />
                <path d={svgPaths.p20dfaa80} fill="white" />
                <path d={svgPaths.p3438e080} fill="white" />
              </g>
              <path d={svgPaths.p3395be00} fill="white" id="Vector" />
            </g>
          </svg>
        </div>
        <button className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
          onClick={() => navigate('/')} 
        >
          Back to Home
        </button>
      </nav>

      {/* 2. Focused Login Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-8 mt-4 md:mt-6">
        <div className="w-full max-w-sm">
          
          <div className="mb-10 text-center">
            <h1 className="text-5xl font-bold tracking-tighter mb-4">
              Welcome, Get Started
            </h1>
            <p className="text-[#888888] text-lg">
              Enter your details to continue.
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <input
                type="text"
                placeholder="Name"
                className="w-full bg-[#111111] border-none rounded-lg px-4 py-4 text-white placeholder:text-[#444444] focus:ring-1 focus:ring-white/20 transition-all"
                onChange={(e) => setProfile({...profile, name: e.target.value})}
                required
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Email address"
                className="w-full bg-[#111111] border-none rounded-lg px-4 py-4 text-white placeholder:text-[#444444] focus:ring-1 focus:ring-white/20 transition-all"
                onChange={(e) => setProfile({...profile, email: e.target.value})}
                required
              />
            </div>
            <div>
              <input
                type="password"
                placeholder="Password"
                className="w-full bg-[#111111] border-none rounded-lg px-4 py-4 text-white placeholder:text-[#444444] focus:ring-1 focus:ring-white/20 transition-all"
                onChange={(e) => setProfile({...profile, password: e.target.value})}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-lg font-bold text-white mt-4 active:scale-[0.99] transition-transform"
              style={{
                background: 'linear-gradient(90deg, #F0939B 0%, #906EF5 100%)'
              }}
            >
              Sign Up
            </button>
          </form>

          <div className="mt-8 text-center">
            <button className="text-sm text-[#888888] hover:text-white transition-colors">
              Already have an account? <span className="text-white font-bold" onClick={() => navigate('/login')}>Log in</span>
            </button>
          </div>
        </div>
      </main>

      {/* 3. The "Squid" Glow - subtle, not distracting */}
      <div className="fixed top-1/2 right-0 -translate-y-1/2 w-[300px] h-[300px] bg-white/5 blur-[100px] rounded-full pointer-events-none" />
    </div>
  );
};

export default SignupPage;