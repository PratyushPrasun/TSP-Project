import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import toast from 'react-hot-toast';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAdminAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success('Logged in successfully');
      navigate('/admin/dashboard');
    } catch (err) { toast.error(err.response?.data?.message || 'Login failed'); }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#191b1e] px-4">
      <div className="admin-card w-full max-w-sm p-7 space-y-6">
        <div className="text-center space-y-1">
          <div className="w-10 h-10 rounded-xl bg-[#ff014f] mx-auto flex items-center justify-center text-white text-sm font-bold mb-3">
            P
          </div>
          <h1 className="admin-title text-xl">Admin <span className="gradient-text">Login</span></h1>
          <p className="admin-subtitle text-xs">Sign in to manage your portfolio</p>
        </div>

        <form onSubmit={handleSubmit} className="admin-form space-y-4">
          <div className="admin-input-group">
            <label className="admin-label">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              required className="admin-input" placeholder="admin@example.com" />
          </div>
          <div className="admin-input-group">
            <label className="admin-label">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              required className="admin-input" placeholder="••••••••" />
          </div>
          <button type="submit" disabled={loading} className="admin-button admin-btn-primary w-full py-2.5">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
