import { useState } from "react";
import { LogOut, Mail, Menu, X } from "lucide-react";
import { Link, useNavigate } from 'react-router-dom';
import Swal from "sweetalert2";

const Navbar = () => {
    const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

const HandleLogout = () => {

  Swal.fire({
      title: "Logout?",
      text: "Apakah Anda yakin ingin keluar?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, Keluar",
      cancelButtonText: "Batal",
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
    }).then((result) => {
      if (result.isConfirmed) {
        // 🔒 Hapus token dari localStorage
        localStorage.removeItem("token");

        Swal.fire({
          title: "Berhasil Logout",
          text: "Anda telah keluar dari sistem.",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });

        // 🚀 Arahkan ke halaman login
        navigate("/login");
      }
    });
};

  return (
    <nav className="bg-gradient-to-r from-red-800 via-red-700 to-red-800 text-white shadow-xl fixed top-0 left-0 w-full z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* 🔹 Logo & Title */}
        <div className="flex items-center space-x-2">
          <Mail className="w-6 h-6 text-white animate-pulse" />
          <h1 className="text-lg md:text-2xl font-bold tracking-wide drop-shadow-sm">
            Email Monitoring
          </h1>
        </div>

        {/* 🔹 Menu Desktop */}
        <div className="hidden md:flex items-center space-x-6">
          <Link to={"/"} className="relative group">
            <span className="hover:text-red-200 transition">Dashboard</span>
            <span className="absolute left-0 bottom-0 w-0 group-hover:w-full h-[2px] bg-white transition-all duration-300"></span>
          </Link>

          <Link to="/inbox" className="relative group">
            <span className="hover:text-red-200 transition">Inbox</span>
            <span className="absolute left-0 bottom-0 w-0 group-hover:w-full h-[2px] bg-white transition-all duration-300"></span>
          </Link>
          <Link to="/message" className="relative group">
            <span className="hover:text-red-200 transition">Message</span>
            <span className="absolute left-0 bottom-0 w-0 group-hover:w-full h-[2px] bg-white transition-all duration-300"></span>
          </Link>

          <Link to="/reports" className="relative group">
            <span className="hover:text-red-200 transition">Reports</span>
            <span className="absolute left-0 bottom-0 w-0 group-hover:w-full h-[2px] bg-white transition-all duration-300"></span>
          </Link>

          <button className="relative group">
            <span className="hover:text-red-200 transition">Settings</span>
            <span className="absolute left-0 bottom-0 w-0 group-hover:w-full h-[2px] bg-white transition-all duration-300"></span>
          </button>
          

           <button onClick={HandleLogout} className="flex items-center gap-2 bg-white text-red-700 px-4 py-2 rounded-xl shadow hover:bg-red-100 transition duration-200">
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>

        {/* 🔹 Hamburger Icon */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none hover:scale-110 transition"
          >
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* 🔹 Mobile Menu */}
      <div
        className={`md:hidden bg-red-700/95 backdrop-blur-sm overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col space-y-4 px-6 py-4">
          <button className="hover:text-red-200 text-left">Dashboard</button>
          <button className="hover:text-red-200 text-left">Inbox</button>
          <button className="hover:text-red-200 text-left">Reports</button>
          <button className="hover:text-red-200 text-left">Settings</button>

          <button className="flex items-center gap-2 bg-white text-red-700 px-4 py-2 rounded-xl shadow hover:bg-red-100 transition duration-200">
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
