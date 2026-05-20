import { Link, useNavigate } from 'react-router-dom';
import { authStore } from '../store/authStore';

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    authStore.logout();
    navigate('/login');
  };

  return (
    <nav className="bg-indigo-700 text-white px-6 py-3 flex items-center justify-between shadow-md">
      <div className="flex items-center gap-6">
        <Link to="/dashboard" className="text-lg font-bold tracking-tight hover:text-indigo-200">
          TaskManager
        </Link>
        <Link to="/projects" className="text-sm hover:text-indigo-200">Projects</Link>
        <Link to="/my-tasks" className="text-sm hover:text-indigo-200">My Tasks</Link>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm text-indigo-200">{authStore.getUsername()}</span>
        <button
          onClick={handleLogout}
          className="text-sm bg-indigo-600 hover:bg-indigo-500 px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
