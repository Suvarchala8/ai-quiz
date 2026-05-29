import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '../utils/constants';

const Navbar = () => {
  const location = useLocation();
  const isHome   = location.pathname === ROUTES.HOME;

  return (
    <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

        <Link to={ROUTES.HOME} className="flex items-center gap-2">
          <span className="text-2xl">🧠</span>
          <span className="text-white font-bold text-lg tracking-tight">
            AI<span className="text-purple-400">Quiz</span>
          </span>
        </Link>

        {!isHome && (
          <Link
            to={ROUTES.HOME}
            className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1"
          >
            ← Back to Home
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;