import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ClientProtectedRoute({ children }) {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!currentUser) {
    return <Navigate to="/client-register" replace />;
  }

  return children;
}

export default ClientProtectedRoute;