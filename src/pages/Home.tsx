import { useEffect, useState } from "react";
import { Mail, Inbox, AlertCircle, Loader2 } from "lucide-react";

interface Email {
  id: string;
  from_email: string;
  subject: string;
  received_at: string;
  is_read: boolean;
}

const Home = () => {
  const [emails, setEmails] = useState<Email[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 📡 Ambil data email dari backend
  useEffect(() => {
    const fetchEmails = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/monitor/messages", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        if (!res.ok) throw new Error("Gagal memuat pesan email");
        const data = await res.json();

        if (data && Array.isArray(data.data)) {
          // 🔽 Ambil 5 data email terbaru berdasarkan tanggal
          const sorted = data.data.sort(
            (a: Email, b: Email) =>
              new Date(b.received_at).getTime() - new Date(a.received_at).getTime()
          );
          setEmails(sorted.slice(0, 5)); // hanya 5 data terbaru
        } else {
          throw new Error("Format data tidak valid dari server");
        }
      } catch (err: any) {
        console.error("❌ Error Fetch:", err);
        setError(err.message || "Terjadi kesalahan saat mengambil email");
      } finally {
        setLoading(false);
      }
    };

    fetchEmails();
  }, []);

  // 📊 Hitung statistik
  const totalEmails = emails.length;
  const unreadEmails = emails.filter((e) => !e.is_read).length;
  const spamEmails = 3; // sementara dummy

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <main className="p-8">
        <h2 className="text-2xl font-semibold mb-6 text-blue-700 flex items-center gap-2">
          📊 Ringkasan Monitoring
        </h2>

        {/* 📦 Ringkasan Statistik */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow flex items-center justify-between hover:shadow-md transition">
            <div>
              <h3 className="text-lg font-medium text-gray-700">Total Email</h3>
              <p className="text-3xl font-bold text-blue-600 mt-2">{totalEmails}</p>
            </div>
            <Inbox className="w-12 h-12 text-blue-500" />
          </div>

          <div className="bg-white p-6 rounded-2xl shadow flex items-center justify-between hover:shadow-md transition">
            <div>
              <h3 className="text-lg font-medium text-gray-700">Belum Dibaca</h3>
              <p className="text-3xl font-bold text-yellow-500 mt-2">{unreadEmails}</p>
            </div>
            <Mail className="w-12 h-12 text-yellow-500" />
          </div>

          <div className="bg-white p-6 rounded-2xl shadow flex items-center justify-between hover:shadow-md transition">
            <div>
              <h3 className="text-lg font-medium text-gray-700">Spam</h3>
              <p className="text-3xl font-bold text-red-500 mt-2">{spamEmails}</p>
            </div>
            <AlertCircle className="w-12 h-12 text-red-500" />
          </div>
        </div>

        {/* 📨 Daftar Email */}
        <section className="mt-10">
          <h3 className="text-xl font-semibold mb-4 text-slate-700 flex items-center gap-2">
            📬 5 Email Terbaru
          </h3>

          {/* 🌀 Loading */}
          {loading && (
            <div className="flex justify-center py-10 text-blue-600">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
          )}

          {/* ❌ Error */}
          {error && (
            <div className="bg-red-100 text-red-700 p-4 rounded-xl">{error}</div>
          )}

          {/* ✅ Tabel Data */}
          {!loading && !error && (
            <div className="overflow-x-auto bg-white rounded-2xl shadow-md">
              <table className="min-w-full border-collapse">
                <thead className="bg-red-800 text-white text-left">
                  <tr>
                    <th className="py-3 px-4">No</th>
                    <th className="py-3 px-4">Pengirim</th>
                    <th className="py-3 px-4">Subjek</th>
                    <th className="py-3 px-4">Tanggal</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {emails.map((email, index) => (
                    <tr key={email.id} className="border-b hover:bg-slate-50 transition">
                      <td className="py-3 px-4">{index + 1}</td>
                      <td className="py-3 px-4">{email.from_email}</td>
                      <td className="py-3 px-4">{email.subject}</td>
                      <td className="py-3 px-4">
                        {new Date(email.received_at).toLocaleString()}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${
                            email.is_read
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {email.is_read ? "Dibaca" : "Belum Dibaca"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default Home;
