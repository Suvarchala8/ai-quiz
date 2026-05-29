import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar      from './components/Navbar.jsx';
import HomePage    from './pages/HomePage.jsx';
import QuizPage    from './pages/QuizPage.jsx';
import ResultsPage from './pages/ResultsPage.jsx';
import { ROUTES }  from './utils/constants.js';

const App = () => (
  <div className="min-h-screen bg-gray-950 text-white">
    <Navbar />
    <Routes>
      <Route path={ROUTES.HOME}    element={<HomePage />}    />
      <Route path={ROUTES.QUIZ}    element={<QuizPage />}    />
      <Route path={ROUTES.RESULTS} element={<ResultsPage />} />
      <Route path="*"              element={<Navigate to={ROUTES.HOME} replace />} />
    </Routes>
  </div>
);

export default App;