import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

interface Attachment {
  filename: string;
  mimeType: string;
  url: string;
}

interface MessageData {
  id: string;
  subject: string;
  from_email: string;
  received_at: string;
  body: string;
  attachments?: Attachment[];
}

const Message = () => {
  const [messages, setMessages] = useState<MessageData[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const messagesPerPage = 6;

  // 🔹 Ambil data pesan dari backend
  const fetchMessages = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:8000/api/monitor/messages", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (Array.isArray(res.data.data)) {
        setMessages(res.data.data);
      } else {
        console.warn("Format data tidak sesuai:", res.data);
        setMessages([]);
      }
    } catch (error) {
      console.error("Gagal mengambil pesan:", error);
      Swal.fire("Error", "Gagal mengambil pesan Gmail.", "error");
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // 🔹 Pagination logic
  const indexOfLastMessage = currentPage * messagesPerPage;
  const indexOfFirstMessage = indexOfLastMessage - messagesPerPage;
  const currentMessages = messages.slice(indexOfFirstMessage, indexOfLastMessage);
  const totalPages = Math.ceil(messages.length / messagesPerPage);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // 🔹 Handle download file dengan token
  const handleDownload = async (filename: string) => {
    const token = localStorage.getItem("token");
    if (!token) {
      Swal.fire("Error", "Anda belum login.", "error");
      return;
    }

    try {
      const res = await fetch(`http://localhost:8000/api/download/${filename}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Gagal mengunduh file");

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (error) {
      console.error("Error download:", error);
      Swal.fire("Error", "Gagal mengunduh file.", "error");
    }
  };

  // 🔹 Detail pesan modal (dengan file)
  const handleDetail = (msg: MessageData) => {
    const attachmentList =
      msg.attachments && msg.attachments.length > 0
        ? msg.attachments
            .map(
              (att) => `
            <li style="margin-bottom:6px;">
              📎 <strong>${att.filename}</strong><br/>
              <button 
                onclick="window.handleSecureDownload('${att.filename}')" 
                style="background:#2563eb;color:white;padding:6px 12px;border:none;border-radius:6px;margin-top:4px;cursor:pointer">
                🔗 Unduh Lampiran
              </button>
            </li>
          `
            )
            .join("")
        : "<i>Tidak ada lampiran</i>";

    // ⬇️ Simpan fungsi global agar tombol di SweetAlert bisa akses
    (window as any).handleSecureDownload = handleDownload;

    Swal.fire({
      title: msg.subject || "(Tanpa Subjek)",
      html: `
        <div style="text-align:left; font-size:15px; line-height:1.6">
          <p><strong>📧 Pengirim:</strong> ${msg.from_email}</p>
          <p><strong>🗓️ Diterima:</strong> ${msg.received_at}</p>
          <hr style="margin:10px 0;">
          <p><strong>💬 Isi Pesan:</strong></p>
          <div style="background:#f9fafb; padding:12px; border-radius:8px; white-space:pre-wrap;">
            ${msg.body || "(Tidak ada isi pesan)"}
          </div>
          <hr style="margin:10px 0;">
          <p><strong>📎 Lampiran:</strong></p>
          <ul style="list-style:none; padding-left:0;">${attachmentList}</ul>
        </div>
      `,
      icon: "info",
      confirmButtonText: "Tutup",
      width: 700,
      customClass: {
        popup: "rounded-2xl shadow-lg",
      },
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 flex flex-col items-center py-10 px-4 font-sans">
      <div className="w-full bg-white shadow-lg rounded-2xl p-6 border border-gray-200">
        <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center flex items-center justify-center gap-2">
          📬 Daftar Pesan Gmail
        </h1>

        {loading ? (
          <div className="text-center py-6 text-gray-500 animate-pulse">
            Sedang memuat pesan...
          </div>
        ) : messages.length === 0 ? (
          <p className="text-center text-gray-500">Tidak ada pesan ditemukan.</p>
        ) : (
          <>
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full border-collapse text-sm md:text-base">
                <thead className="bg-red-700 text-white font-semibold">
                  <tr>
                    <th className="py-3 px-4 text-left">No</th>
                    <th className="py-3 px-4 text-left">Subjek</th>
                    <th className="py-3 px-4 text-left">Pengirim</th>
                    <th className="py-3 px-4 text-left">Tanggal</th>
                    <th className="py-3 px-4 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {currentMessages.map((msg, index) => (
                    <tr
                      key={msg.id || index}
                      className="hover:bg-blue-50 transition duration-200 border-b"
                    >
                      <td className="py-3 px-4">{indexOfFirstMessage + index + 1}</td>
                      <td className="py-3 px-4 font-medium text-gray-800 truncate max-w-[250px]">
                        {msg.subject || "(Tanpa Subjek)"}
                      </td>
                      <td className="py-3 px-4 text-gray-700">{msg.from_email}</td>
                      <td className="py-3 px-4 text-gray-600">{msg.received_at}</td>
                      <td className="py-3 px-4 text-center">
                        <button
                          onClick={() => handleDetail(msg)}
                          className="bg-blue-700 hover:bg-blue-800 text-white px-3 py-1 rounded-lg text-sm transition-all duration-200 shadow-sm"
                        >
                          Lihat Detail
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* 🔹 Pagination */}
            <div className="flex justify-center items-center gap-2 mt-6 flex-wrap">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  onClick={() => handlePageChange(i + 1)}
                  className={`px-4 py-2 rounded-lg border transition-all duration-200 ${
                    currentPage === i + 1
                      ? "bg-blue-600 text-white border-blue-600 shadow"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-blue-100"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Message;
