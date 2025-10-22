import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion"; // optional: npm install framer-motion

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-screen  from-blue-50 to-indigo-100 text-gray-800 font-sans px-4">
      {/* Animasi angka 404 */}
      <motion.h1
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 10 }}
        className="text-[120px] font-extrabold text-blue-600 drop-shadow-lg"
      >
        404
      </motion.h1>

      {/* Pesan */}
      <p className="text-xl mt-4 mb-8 text-gray-600 text-center">
        Oops! Halaman yang kamu cari tidak ditemukan. 😢
      </p>

      {/* Tombol kembali */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate("/")}
        className="px-6 py-3 rounded-2xl bg-blue-600 text-white font-medium shadow-md hover:bg-blue-700 transition-all"
      >
        Kembali ke Beranda
      </motion.button>

      {/* Ilustrasi tambahan */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="mt-10 text-sm text-gray-500"
      >
        <span>✨ Tenang, kamu masih bisa kembali ke jalan yang benar.</span>
      </motion.div>
    </div>
  );
};

export default NotFound;
