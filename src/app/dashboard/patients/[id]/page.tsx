"use client";

import { useState, useEffect, use } from "react";
import { ArrowLeft, FileText, Calendar, Download, Share2, Trash2, PenTool, LayoutGrid, List } from "lucide-react";
import Link from "next/link";
import { UploadExamForm } from "@/components/exams/UploadExamForm";
import { ShareExamModal } from "@/components/exams/ShareExamModal";
import { Odontogram } from "@/components/clinical/Odontogram";
import { ImageAnnotator } from "@/components/exams/ImageAnnotator";

interface Exam {
  id: string;
  title: string;
  description: string | null;
  fileUrl: string;
  createdAt: string;
}

interface Patient {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  exams: Exam[];
}

export default function PatientDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [patient, setPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedExam, setSelectedExam] = useState<any>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [annotatingExam, setAnnotatingExam] = useState<Exam | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const fetchPatient = async () => {
    try {
      const res = await fetch("/api/patients"); 
      if (res.ok) {
        const data = await res.json();
        const found = data.find((p: any) => p.id === id);
        if (found) setPatient(found);
      }
    } catch (error) {
      console.error("Error fetching patient:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatient();
  }, [id]);

  const handleShare = (exam: Exam) => {
    if (!patient) return;
    setSelectedExam({
      id: exam.id,
      title: exam.title,
      fileUrl: exam.fileUrl,
      patientName: patient.name,
      patientPhone: patient.phone,
      patientEmail: patient.email,
    });
    setIsShareModalOpen(true);
  };

  const handleSaveAnnotation = async (blob: Blob) => {
    if (!annotatingExam || !patient) return;
    
    const file = new File([blob], `anotacion_${annotatingExam.title}.jpg`, { type: "image/jpeg" });
    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", `Anotación: ${annotatingExam.title}`);
    formData.append("description", "Imagen anotada desde el visor clínico.");
    formData.append("patientId", patient.id);

    try {
      const res = await fetch("/api/exams", {
        method: "POST",
        body: formData,
      });
      if (res.ok) {
        setAnnotatingExam(null);
        fetchPatient(); // Refresh list
      }
    } catch (error) {
      console.error("Error uploading annotation", error);
    }
  };

  const isImage = (url: string) => {
    return /\.(jpg|jpeg|png|webp)$/i.test(url) || !url.endsWith('.pdf');
  };

  if (loading) {
    return <div className="p-8 text-center">Cargando expediente...</div>;
  }

  if (!patient) {
    return <div className="p-8 text-center">Paciente no encontrado</div>;
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <Link
          href="/dashboard/patients"
          className="inline-flex items-center text-sm text-slate-500 hover:text-blue-600 mb-4 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Volver a Pacientes
        </Link>
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">{patient.name}</h1>
            <div className="mt-2 flex flex-wrap gap-4 text-sm text-slate-500">
              {patient.email && <span>{patient.email}</span>}
              {patient.phone && <span>• {patient.phone}</span>}
            </div>
          </div>
          <div className="flex gap-3">
            {/* Global patient actions could go here */}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Left Column: Clinical & Exams */}
        <div className="lg:col-span-2 space-y-6 lg:space-y-8">
          
          {/* Odontogram Section */}
          <section>
            <Odontogram patientId={patient.id} />
          </section>

          {/* Exams List */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-slate-900">Exámenes y Radiografías</h2>
              <div className="flex bg-slate-100 p-1 rounded-lg">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-1.5 rounded-md transition-all ${viewMode === "grid" ? "bg-white shadow-sm text-blue-600" : "text-slate-500 hover:text-slate-700"}`}
                  title="Vista Cuadrícula"
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-1.5 rounded-md transition-all ${viewMode === "list" ? "bg-white shadow-sm text-blue-600" : "text-slate-500 hover:text-slate-700"}`}
                  title="Vista Lista"
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
            
            {patient.exams && patient.exams.length > 0 ? (
              viewMode === "grid" ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {patient.exams.map((exam) => (
                    <div key={exam.id} className="bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md transition-shadow group relative">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-50 rounded-lg">
                            <FileText className="h-6 w-6 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-medium text-slate-900 truncate pr-4">{exam.title}</h3>
                            <p className="text-xs text-slate-500 flex items-center mt-1">
                              <Calendar className="h-3 w-3 mr-1" />
                              {new Date(exam.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </div>
                      {exam.description && (
                        <p className="mt-3 text-sm text-slate-600 line-clamp-2">
                          {exam.description}
                        </p>
                      )}
                      <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center">
                        <div className="flex gap-2">
                          <a 
                            href={exam.fileUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-sm font-medium text-slate-600 hover:text-blue-600 flex items-center"
                            title="Descargar"
                          >
                            <Download className="h-4 w-4" />
                          </a>
                          {isImage(exam.fileUrl) && (
                            <button
                              onClick={() => setAnnotatingExam(exam)}
                              className="text-sm font-medium text-slate-600 hover:text-yellow-600 flex items-center"
                              title="Anotar / Dibujar"
                            >
                              <PenTool className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                        <button
                          onClick={() => handleShare(exam)}
                          className="text-sm font-medium text-blue-600 hover:text-blue-800 flex items-center"
                        >
                          <Share2 className="h-4 w-4 mr-1" />
                          Compartir
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Nombre</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Fecha</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Descripción</th>
                        <th scope="col" className="relative px-6 py-3"><span className="sr-only">Acciones</span></th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                      {patient.exams.map((exam) => (
                        <tr key={exam.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <FileText className="h-4 w-4 text-blue-600 mr-2" />
                              <span className="text-sm font-medium text-slate-900">{exam.title}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-slate-500">{new Date(exam.createdAt).toLocaleDateString()}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-slate-500 line-clamp-1 max-w-xs">{exam.description || "-"}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex justify-end gap-3">
                              <a href={exam.fileUrl} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600" title="Descargar">
                                <Download className="h-4 w-4" />
                              </a>
                              {isImage(exam.fileUrl) && (
                                <button onClick={() => setAnnotatingExam(exam)} className="text-slate-400 hover:text-yellow-600" title="Anotar">
                                  <PenTool className="h-4 w-4" />
                                </button>
                              )}
                              <button onClick={() => handleShare(exam)} className="text-slate-400 hover:text-blue-600" title="Compartir">
                                <Share2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            ) : (
              <div className="bg-slate-50 rounded-xl p-8 text-center border border-dashed border-slate-300">
                <FileText className="mx-auto h-10 w-10 text-slate-400" />
                <p className="mt-2 text-sm text-slate-500">No hay exámenes registrados.</p>
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Upload Form */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sticky top-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Subir Nuevo Examen</h2>
            <UploadExamForm patientId={patient.id} onSuccess={fetchPatient} />
          </div>
        </div>
      </div>

      <ShareExamModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        exam={selectedExam}
      />

      {annotatingExam && (
        <ImageAnnotator
          imageUrl={annotatingExam.fileUrl}
          onSave={handleSaveAnnotation}
          onCancel={() => setAnnotatingExam(null)}
        />
      )}
    </div>
  );
}
