import { useEffect, useState } from "react";
import { Loader2, Mail, AlertCircle } from "lucide-react";

interface EmailLog {
  id: number;
  to_email: string;
  subject: string;
  message: string;
  filename: string | null;
  status: string;
  created_at: string;
}

const Repost = () => {
  const [logs, setLogs] = useState<EmailLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 🔹 Ambil data laporan email
  const fetchEmailLogs = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Token tidak ditemukan. Silakan login kembali.");
        setLoading(false);
        return;
      }

      const res = await fetch("http://localhost:8000/email-status", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Gagal mengambil data email.");
      const data = await res.json();
      setLogs(data);
    } catch (err) {
      setError("❌ Terjadi kesalahan saat memuat data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmailLogs();
  }, []);

  // 🔹 Fungsi download dengan Bearer Token
  const handleDownload = async (filename: string) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Token tidak ditemukan. Silakan login ulang.");
        return;
      }

      const response = await fetch(
        `http://localhost:8000/api/download/${filename}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Gagal mengunduh file.");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error saat mengunduh file:", error);
      alert("Terjadi kesalahan saat mengunduh file.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 py-10 px-6 font-poppins">
      <div className=" mx-auto bg-white shadow-2xl rounded-2xl p-8 border border-gray-200">
        <h1 className="text-3xl font-bold text-red-700 mb-6 flex items-center gap-2">
          <Mail className="w-7 h-7 text-red-600" /> Laporan Pengiriman Email
        </h1>

        {loading ? (
          <div className="flex justify-center items-center py-20 text-gray-600">
            <Loader2 className="animate-spin w-6 h-6 mr-2" /> Memuat data...
          </div>
        ) : error ? (
          <div className="flex justify-center items-center text-red-600 gap-2 font-medium">
            <AlertCircle className="w-5 h-5" /> {error}
          </div>
        ) : logs.length === 0 ? (
          <p className="text-center text-gray-500 font-medium py-10">
            Tidak ada data pengiriman email yang tersedia.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm text-left border-collapse">
              <thead className="bg-red-700 text-white">
                <tr>
                  <th className="px-5 py-3">#</th>
                  <th className="px-5 py-3">Tujuan</th>
                  <th className="px-5 py-3">Subjek</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Lampiran</th>
                  <th className="px-5 py-3">Tanggal</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log, index) => (
                  <tr
                    key={log.id}
                    className="border-b hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-5 py-3 font-medium text-gray-700">
                      {index + 1}
                    </td>
                    <td className="px-5 py-3 text-gray-700">{log.to_email}</td>
                    <td className="px-5 py-3 text-gray-700">{log.subject}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`px-3 py-1 text-xs font-semibold rounded-full ${
                          log.status === "terkirim"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {log.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-gray-700">
                      {log.filename ? (
                        <button
                          onClick={() => handleDownload(log.filename!)}
                          className="text-blue-600 hover:underline"
                        >
                          {log.filename}
                        </button>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td className="px-5 py-3 text-gray-500">
                      {new Date(log.created_at).toLocaleString("id-ID")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Repost;
