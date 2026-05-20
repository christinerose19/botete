import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Wrench } from 'lucide-react';
import { toast } from 'sonner';

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // Simple mock authentication
    if (email && password) {
      toast.success('Login successful!');

      // Route based on email domain for demo purposes
      if (email.includes('admin')) {
        navigate('/admin');
      } else {
        navigate('/customer');
      }
    } else {
      toast.error('Please enter email and password');
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#1e3a8a] to-[#3b82f6] items-center justify-center p-12">
        <div className="text-white text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Wrench className="w-16 h-16" />
          </div>
          <h1 className="text-4xl font-bold mb-4">MotoFix Pro</h1>
          <p className="text-xl text-blue-100">
            Professional Motorcycle Repair Management
          </p>
        </div>
      </div>

      {/* Right side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="lg:hidden flex items-center justify-center gap-2 mb-6">
              <Wrench className="w-8 h-8 text-[#1e3a8a]" />
              <h2 className="text-2xl font-bold text-gray-900">MotoFix Pro</h2>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h2>
            <p className="text-gray-600 mb-8">Sign in to your account</p>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] focus:border-transparent"
                  placeholder="admin@motofix.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] focus:border-transparent"
                  placeholder="••••••••"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#1e3a8a] text-white py-3 rounded-lg hover:bg-[#1e40af] transition-colors font-medium"
              >
                Sign In
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600">
                Don't have an account?{' '}
                <button
                  onClick={() => navigate('/register')}
                  className="text-[#1e3a8a] hover:underline font-medium"
                >
                  Create Account
                </button>
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-xs text-gray-500 text-center">
                Demo accounts: admin@motofix.com (Admin) | customer@motofix.com (Customer)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
