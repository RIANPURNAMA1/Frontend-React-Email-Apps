import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Inbox from "./pages/Inbox";
import Message from "./pages/Message";
import Reports from "./pages/Reports";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import GuestProtected from "./components/GuestProtected";
import useAutoLogout from "./hooks/UseAutoLogout";
import Footer from "./pages/Footer";

// 💡 Komponen untuk mengatur layout dan navbar
const AppContent = () => {
  const location = useLocation();

  // Sembunyikan Navbar hanya di halaman login
  const hideNavbar = location.pathname === "/login";

    // ⏳ Auto Logout setelah 5 menit tanpa aktivitas
  useAutoLogout(5 * 60 * 1000);

  return (
    <>
      {!hideNavbar && <Navbar />}

      {/* Tambahkan padding atas jika Navbar tampil */}
      <main className={`px-6 ${!hideNavbar ? "pt-20" : ""}`}>
        <Routes>
          {/* 🔒 Halaman hanya untuk pengguna belum login */}
          <Route
            path="/login"
            element={
              <GuestProtected>
                <Login />
              </GuestProtected>
            }
          />

          {/* 🔐 Halaman yang butuh autentikasi */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          <Route
            path="/inbox"
            element={
              <ProtectedRoute>
                <Inbox />
              </ProtectedRoute>
            }
          />

          <Route
            path="/message"
            element={
              <ProtectedRoute>
                <Message />
              </ProtectedRoute>
            }
          />

          <Route
            path="/reports"
            element={
              <ProtectedRoute>
                <Reports />
              </ProtectedRoute>
            }
          />

          {/* 🚫 Halaman tidak ditemukan */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer/>
      </main>
    </>
  );
};

// 🌐 Root Application
function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
