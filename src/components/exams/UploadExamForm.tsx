"use client";

import { useState, useRef } from "react";
import { UploadCloud, File, X, CheckCircle, Loader2 } from "lucide-react";

interface UploadExamFormProps {
  patientId: string;
  onSuccess: () => void;
}

export function UploadExamForm({ patientId, onSuccess }: UploadExamFormProps) {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<"idle" | "success" | "error">("idle");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      // Auto-fill title with filename if empty
      if (!title) {
        setTitle(e.target.files[0].name.split('.')[0]);
      }
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      if (!title) {
        setTitle(e.dataTransfer.files[0].name.split('.')[0]);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !title) return;

    setLoading(true);
    setUploadStatus("idle");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("patientId", patientId);

    try {
      const res = await fetch("/api/exams", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        setUploadStatus("success");
        setFile(null);
        setTitle("");
        setDescription("");
        if (fileInputRef.current) fileInputRef.current.value = "";
        setTimeout(() => {
          setUploadStatus("idle");
          onSuccess();
        }, 2000);
      } else {
        setUploadStatus("error");
      }
    } catch (error) {
      setUploadStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Drop Zone */}
      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
          file ? "border-blue-500 bg-blue-50" : "border-slate-300 hover:border-blue-400 hover:bg-slate-50"
        }`}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
      >
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          onChange={handleFileChange}
          accept=".pdf,.jpg,.jpeg,.png,.dcm"
        />
        
        {file ? (
          <div className="flex items-center justify-center gap-2 text-blue-700">
            <File className="h-5 w-5" />
            <span className="text-sm font-medium truncate max-w-[150px]">{file.name}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFile(null);
              }}
              className="p-1 hover:bg-blue-200 rounded-full"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div 
            className="cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
          >
            <UploadCloud className="mx-auto h-10 w-10 text-slate-400 mb-2" />
            <p className="text-sm font-medium text-slate-700">
              Haz clic o arrastra un archivo
            </p>
            <p className="text-xs text-slate-500 mt-1">
              PDF, Imágenes o DICOM
            </p>
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Título del Examen</label>
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm py-2 px-3 border"
          placeholder="Ej. Radiografía Panorámica"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Notas (Opcional)</label>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm py-2 px-3 border"
          placeholder="Detalles adicionales..."
        />
      </div>

      <button
        type="submit"
        disabled={!file || loading}
        className={`w-full flex justify-center items-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white transition-all ${
          uploadStatus === "success"
            ? "bg-green-600 hover:bg-green-700"
            : "bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        }`}
      >
        {loading ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : uploadStatus === "success" ? (
          <>
            <CheckCircle className="h-5 w-5 mr-2" />
            Subido Correctamente
          </>
        ) : (
          "Subir Examen"
        )}
      </button>

      {uploadStatus === "error" && (
        <p className="text-sm text-red-600 text-center">Error al subir el archivo. Intenta de nuevo.</p>
      )}
    </form>
  );
}
