import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import Mentors from './pages/Mentors';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';
import { Menu, X, ShieldAlert } from 'lucide-react';
import { useState } from 'react';

// Protected route wrapper
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { admin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-8 h-8 border-3 border-purple-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!admin) {
    return <Navigate to="/admin" replace />;
  }

  return <>{children}</>;
};

// Navbar component
const Navbar: React.FC = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Hide navbar on admin pages
  const isAdminPage = location.pathname.startsWith('/admin');
  if (isAdminPage) return null;

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/services', label: 'Services' },
    { to: '/mentors', label: 'Mentors' },
    { to: '/testimonials', label: 'Testimonials' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-900/80">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center font-bold text-white shadow-md shadow-indigo-600/20 group-hover:shadow-indigo-500/30 transition">
            TX
          </div>
          <span className="text-lg font-extrabold tracking-tight text-slate-100">TraceX</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition duration-200 ${
                location.pathname === link.to
                  ? 'bg-slate-900 text-slate-100'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="w-px h-6 bg-slate-800 mx-2" />
          <Link
            to="/admin"
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-purple-400 hover:bg-purple-950/20 hover:text-purple-300 transition duration-200"
          >
            <ShieldAlert className="w-3.5 h-3.5" /> Admin
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 hover:bg-slate-900 rounded-xl text-slate-300 transition"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-900 bg-slate-950/95 backdrop-blur-xl px-6 py-4 space-y-2 animate-fade-in">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={`block px-4 py-3 rounded-xl text-sm font-semibold transition ${
                location.pathname === link.to
                  ? 'bg-slate-900 text-slate-100'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/admin"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-1.5 px-4 py-3 rounded-xl text-sm font-semibold text-purple-400 hover:bg-purple-950/20 transition"
          >
            <ShieldAlert className="w-3.5 h-3.5" /> Admin Console
          </Link>
        </div>
      )}
    </nav>
  );
};

// Footer component
const Footer: React.FC = () => {
  const location = useLocation();
  if (location.pathname.startsWith('/admin')) return null;

  return (
    <footer className="border-t border-slate-900 bg-slate-950 py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center font-bold text-white text-[10px]">
            TX
          </div>
          <span className="text-xs font-bold text-slate-400">TraceX © {new Date().getFullYear()}</span>
        </div>
        <div className="flex items-center gap-6 text-xs text-slate-500 font-semibold">
          <Link to="/about" className="hover:text-slate-300 transition">About</Link>
          <Link to="/services" className="hover:text-slate-300 transition">Services</Link>
          <Link to="/contact" className="hover:text-slate-300 transition">Contact</Link>
          <Link to="/admin" className="hover:text-purple-400 transition">Admin</Link>
        </div>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="flex flex-col min-h-screen bg-slate-950">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/mentors" element={<Mentors />} />
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin" element={<AdminLogin />} />
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
