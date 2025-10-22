import { Navigate } from "react-router-dom";

interface GuestProtectedProps {
  children: React.ReactNode;
}

const GuestProtected = ({ children }: GuestProtectedProps) => {
  const token = localStorage.getItem("token");

  // 🔐 Jika user sudah login, arahkan ke halaman Home
  if (token) {
    return <Navigate to="/" replace />;
  }

  // Jika belum login, tampilkan halaman login
  return children;
};

export default GuestProtected;
