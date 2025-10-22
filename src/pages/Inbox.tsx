import { useState, useEffect } from "react";
import { Send, Paperclip, Loader2, Mail, FileText } from "lucide-react";

const Inbox = () => {
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("Lamaran Pekerjaan - [Posisi yang Dilamar]");
  const [message, setMessage] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  // 🔹 Template body lamaran profesional otomatis
  useEffect(() => {
    setMessage(`Kepada Yth. HRD [Nama Perusahaan],

Dengan hormat,

Saya yang bertanda tangan di bawah ini bermaksud untuk mengajukan lamaran kerja pada posisi [Posisi yang Dilamar] di perusahaan Bapak/Ibu. Saya memiliki latar belakang pendidikan dan pengalaman yang relevan dengan posisi tersebut.

Bersama email ini, saya lampirkan CV dan dokumen pendukung lainnya untuk bahan pertimbangan Bapak/Ibu.

Saya berharap mendapat kesempatan untuk mengikuti proses wawancara agar dapat menjelaskan potensi saya lebih lanjut.

Atas perhatian dan kesempatan yang diberikan, saya ucapkan terima kasih.

Hormat saya,  
[Nama Lengkap]  
[Nomor Telepon]  
[Email Aktif]`);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const formData = new FormData();
    formData.append("to", to);
    formData.append("subject", subject);
    formData.append("message", message);
    if (file) formData.append("file", file);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setStatus("❌ Token tidak ditemukan. Silakan login kembali.");
        setLoading(false);
        return;
      }

      const res = await fetch("http://localhost:8000/send-email", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        setStatus("✅ Email berhasil dikirim dan disimpan ke database!");
        setTo("");
        setFile(null);
      } else {
        setStatus(`❌ Gagal mengirim: ${data.error || "Terjadi kesalahan."}`);
      }
    } catch (error) {
      console.error(error);
      setStatus("❌ Terjadi kesalahan koneksi ke server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen  flex justify-center py-10 px-4 font-poppins">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full border border-gray-200 transition-all hover:shadow-red-200">
        {/* 🔹 Header */}
        <div className="flex items-center justify-between mb-6 border-b pb-3">
          <h1 className="text-3xl font-bold text-red-700 flex items-center gap-2">
            <Mail className="w-7 h-7 text-red-600" /> Kirim Email Profesional
          </h1>
        </div>

        {/* 🔹 Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* 🔸 Kolom Kiri */}
            <div className="space-y-5">
              {/* Email Tujuan */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  📩 Kepada (Email Tujuan)
                </label>
                <input
                  type="email"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder="contoh: hrd@perusahaan.com"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-red-600 focus:outline-none transition"
                />
              </div>

              {/* Subjek */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  📝 Subjek
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Contoh: Lamaran Pekerjaan - Staff Marketing"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-red-600 focus:outline-none transition"
                />
              </div>

              {/* File Upload */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  📎 Lampiran (Opsional)
                </label>
                <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border rounded-xl hover:bg-gray-100 cursor-pointer transition">
                  <Paperclip className="text-gray-500" />
                  <input
                    type="file"
                    onChange={(e) =>
                      setFile(e.target.files ? e.target.files[0] : null)
                    }
                    className="w-full text-sm text-gray-700 focus:outline-none"
                  />
                </div>
                {file && (
                  <p className="text-sm text-gray-500 mt-2">
                    <FileText className="inline w-4 h-4 mr-1" />
                    {file.name} ({(file.size / 1024).toFixed(1)} KB)
                  </p>
                )}
              </div>
            </div>

            {/* 🔸 Kolom Kanan */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                💬 Pesan
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={14}
                placeholder="Tulis pesan email di sini..."
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-red-600 focus:outline-none resize-none transition bg-gray-50 hover:bg-gray-100"
              ></textarea>
            </div>
          </div>

          {/* 🔹 Tombol Aksi */}
          <div className="flex justify-end mt-6">
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white px-8 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition duration-300 transform hover:-translate-y-0.5"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin w-5 h-5" />
                  Mengirim...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Kirim Email
                </>
              )}
            </button>
          </div>
        </form>

        {/* 🔹 Status Notifikasi */}
        {status && (
          <div
            className={`mt-8 py-3 text-center font-medium rounded-lg ${
              status.startsWith("✅")
                ? "bg-green-100 text-green-700 border border-green-300"
                : "bg-red-100 text-red-700 border border-red-300"
            }`}
          >
            {status}
          </div>
        )}
      </div>
    </div>
  );
};

export default Inbox;
