"use client";

import { useState } from "react";
import { X, Mail, MessageCircle, Loader2, CheckCircle, Copy } from "lucide-react";

interface ShareExamModalProps {
  isOpen: boolean;
  onClose: () => void;
  exam: {
    id: string;
    title: string;
    fileUrl: string;
    patientName: string;
    patientPhone: string | null;
    patientEmail: string | null;
  } | null;
}

export function ShareExamModal({ isOpen, onClose, exam }: ShareExamModalProps) {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  if (!isOpen || !exam) return null;

  const handleSendEmail = async () => {
    setLoading(true);
    setStatus("idle");
    try {
      const res = await fetch("/api/exams/share", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ examId: exam.id, method: "email" }),
      });

      if (res.ok) {
        setStatus("success");
        setMessage("Correo enviado correctamente");
        setTimeout(onClose, 2000);
      } else {
        const data = await res.json();
        setStatus("error");
        setMessage(data.message || "Error al enviar correo");
      }
    } catch (error) {
      setStatus("error");
      setMessage("Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsApp = () => {
    // Format phone number: remove non-digits
    const phone = exam.patientPhone?.replace(/\D/g, "") || "";
    const text = encodeURIComponent(
      `Hola ${exam.patientName}, aquí tienes tu examen "${exam.title}": ${exam.fileUrl}`
    );
    const url = `https://wa.me/${phone}?text=${text}`;
    
    window.open(url, "_blank");
    onClose();
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(exam.fileUrl);
    setStatus("success");
    setMessage("Enlace copiado al portapapeles");
    setTimeout(() => setStatus("idle"), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div 
          className="fixed inset-0 bg-slate-900 bg-opacity-75 transition-opacity backdrop-blur-sm" 
          onClick={onClose}
        ></div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-md w-full">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-xl font-bold leading-6 text-slate-900">
                Compartir Examen
              </h3>
              <button onClick={onClose} className="bg-white rounded-full p-1 hover:bg-slate-100">
                <X className="h-6 w-6 text-slate-400" />
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-sm text-slate-500 mb-4">
                Elige cómo deseas enviar el examen <strong>{exam.title}</strong> a <strong>{exam.patientName}</strong>.
              </p>

              <button
                onClick={handleWhatsApp}
                className="w-full flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all group"
              >
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center group-hover:bg-green-200 transition-colors">
                    <MessageCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="ml-4 text-left">
                    <p className="text-sm font-medium text-slate-900">Enviar por WhatsApp</p>
                    <p className="text-xs text-slate-500">Abre WhatsApp Web o App</p>
                  </div>
                </div>
              </button>

              <button
                onClick={handleSendEmail}
                disabled={loading || !exam.patientEmail}
                className="w-full flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                    <Mail className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4 text-left">
                    <p className="text-sm font-medium text-slate-900">Enviar por Correo</p>
                    <p className="text-xs text-slate-500">
                      {exam.patientEmail || "Sin correo registrado"}
                    </p>
                  </div>
                </div>
                {loading && <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />}
              </button>

              <button
                onClick={handleCopyLink}
                className="w-full flex items-center justify-center p-2 text-sm text-slate-500 hover:text-slate-700"
              >
                <Copy className="h-4 w-4 mr-2" />
                Copiar enlace directo
              </button>

              {status === "success" && (
                <div className="flex items-center justify-center text-green-600 text-sm bg-green-50 p-2 rounded-lg animate-fade-in">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  {message}
                </div>
              )}
              
              {status === "error" && (
                <div className="text-red-600 text-sm bg-red-50 p-2 rounded-lg text-center">
                  {message}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
