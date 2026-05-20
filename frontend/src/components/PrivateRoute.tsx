import { Navigate } from 'react-router-dom';
import { authStore } from '../store/authStore';

export default function PrivateRoute({ children }: { children: React.ReactNode }) {
  return authStore.isAuthenticated() ? <>{children}</> : <Navigate to="/login" replace />;
}
