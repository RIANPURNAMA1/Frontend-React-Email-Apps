import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const useAutoLogout = (timeout: number = 5 * 60 * 1000) => {
  const navigate = useNavigate();
const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);


  const resetTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      const token = localStorage.getItem("token");
      if (token) {
        localStorage.removeItem("token");

        Swal.fire({
          icon: "warning",
          title: "Sesi Berakhir ⚠️",
          text: "Anda otomatis logout karena tidak ada aktivitas selama 5 menit.",
          confirmButtonText: "Login Ulang",
        }).then(() => {
          navigate("/login");
        });
      }
    }, timeout);
  };

  useEffect(() => {
    const events = ["mousemove", "keydown", "click", "scroll"];

    const handleActivity = () => resetTimer();

    events.forEach((event) => window.addEventListener(event, handleActivity));

    resetTimer();

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      events.forEach((event) => window.removeEventListener(event, handleActivity));
    };
  }, [navigate, timeout]);
};

export default useAutoLogout;
