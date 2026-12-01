import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ShieldCheck, Lock, User, ArrowLeft, AlertCircle } from 'lucide-react';

export default function AdminLoginPage() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(username, password);
      navigate('/admin/dashboard');
    } catch (err) {
      const msg = err.response?.data?.message || err.message || (typeof err === 'string' ? err : 'Invalid username or password.');
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#292D39] flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        
        {/* Back Link */}
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#D8DCDF] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Live Website</span>
          </Link>
        </div>

        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-[#D8DCDF]">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-[#000000] text-white flex items-center justify-center mx-auto mb-4 shadow-lg">
              <ShieldCheck className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-extrabold text-[#000000] tracking-tight">
              Admin Control Panel
            </h2>
            <p className="text-xs text-[#55585C] mt-1">
              Prof. (Dr.) Krishnan Sampath Portfolio Management
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#292D39] mb-1.5">
                Username or Email
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#55585C] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  placeholder="admin"
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-[#D8DCDF] focus:border-[#292D39] focus:ring-2 focus:ring-[#292D39]/20 outline-none text-sm text-[#000000] transition-all bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#292D39] mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#55585C] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="admin123"
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-[#D8DCDF] focus:border-[#292D39] focus:ring-2 focus:ring-[#292D39]/20 outline-none text-sm text-[#000000] transition-all bg-white"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-4 rounded-xl text-sm font-bold text-white bg-[#000000] hover:bg-[#292D39] shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed hover:scale-[1.01] active:scale-[0.99]"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <span>Sign In to Dashboard</span>
                )}
              </button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <span className="text-[11px] text-[#55585C]">
              Default Credentials: <code className="bg-[#F0F1F2] px-1.5 py-0.5 rounded text-[#292D39] font-mono">admin</code> / <code className="bg-[#F0F1F2] px-1.5 py-0.5 rounded text-[#292D39] font-mono">admin123</code>
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
