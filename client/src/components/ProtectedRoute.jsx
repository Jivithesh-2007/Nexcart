import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ children, role }) => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check role if specified
  if (role && user?.role !== role) {
    return <Navigate to="/" replace />;
  }

  // Additional check for sellers - must be approved
  if (role === 'seller' && user?.sellerStatus !== 'approved') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full bg-white shadow-lg rounded-lg p-8 text-center">
          <div className="text-yellow-500 text-6xl mb-4">⏳</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Pending Approval</h2>
          <p className="text-gray-600">
            Your seller application is pending admin approval. You'll receive an email once your
            account is approved.
          </p>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
