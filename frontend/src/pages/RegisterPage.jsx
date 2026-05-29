import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth }    from '../hooks/useAuth';
import { register }   from '../services/authService';
import { ROUTES }     from '../utils/constants';
import LoadingSpinner from '../components/LoadingSpinner';

const RegisterPage = () => {
  const { signIn }            = useAuth();
  const navigate              = useNavigate();
  const [form, setForm]       = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const { data } = await register({ name: form.name, email: form.email, password: form.password });
      signIn(data.user, data.token);
      navigate(ROUTES.HOME);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">

        <div className="text-center space-y-1">
          <h1 className="text-3xl font-bold text-white">Create account</h1>
          <p className="text-gray-400 text-sm">Join thousands of learners</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900 border border-gray-800 rounded-2xl p-8 space-y-5">

          <Field label="Full Name"        name="name"     type="text"     value={form.name}     onChange={handleChange} placeholder="John Doe"          />
          <Field label="Email"            name="email"    type="email"    value={form.email}    onChange={handleChange} placeholder="you@example.com"   />
          <Field label="Password"         name="password" type="password" value={form.password} onChange={handleChange} placeholder="Min 6 characters"  />
          <Field label="Confirm Password" name="confirm"  type="password" value={form.confirm}  onChange={handleChange} placeholder="Repeat password"    />

          {error && (
            <p className="text-sm text-red-400 bg-red-500/10 border border-red-800 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit" disabled={loading}
            className="w-full py-3 bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white font-semibold rounded-xl transition-colors"
          >
            {loading ? <LoadingSpinner size="sm" /> : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500">
          Already have an account?{' '}
          <Link to={ROUTES.LOGIN} className="text-purple-400 hover:text-purple-300">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

const Field = ({ label, name, type, value, onChange, placeholder }) => (
  <div className="space-y-1.5">
    <label className="block text-sm text-gray-400">{label}</label>
    <input
      required name={name} type={type} value={value}
      onChange={onChange} placeholder={placeholder}
      className="w-full bg-gray-800 border border-gray-700 text-white placeholder-gray-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition-colors"
    />
  </div>
);

export default RegisterPage;