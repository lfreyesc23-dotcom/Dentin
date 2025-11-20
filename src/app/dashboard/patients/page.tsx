"use client";

import { useState, useEffect } from "react";
import { Plus, Search, User, Phone, Mail, ChevronRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { CreatePatientModal } from "@/components/patients/CreatePatientModal";

interface Patient {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  createdAt: string;
  _count?: {
    exams: number;
  };
}

export default function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchPatients = async () => {
    try {
      const res = await fetch("/api/patients");
      if (res.ok) {
        const data = await res.json();
        setPatients(data);
      }
    } catch (error) {
      console.error("Error fetching patients:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const filteredPatients = patients.filter((patient) =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Pacientes</h1>
          <p className="mt-1 text-slate-500">Gestiona los expedientes y exámenes de tus pacientes.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center px-5 py-2.5 border border-transparent text-sm font-medium rounded-xl text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 shadow-lg shadow-blue-500/30 transition-all hover:scale-105"
        >
          <Plus className="h-5 w-5 mr-2" />
          Nuevo Paciente
        </button>
      </div>

      {/* Search and Filter Bar */}
      <div className="relative max-w-md">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-3 border border-white/20 rounded-xl leading-5 bg-white/60 backdrop-blur-md placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm shadow-sm transition-all hover:bg-white/80"
          placeholder="Buscar por nombre o correo..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-10 w-10 text-blue-600 animate-spin" />
        </div>
      ) : filteredPatients.length === 0 ? (
        <div className="text-center py-20 glass-panel rounded-2xl border border-dashed border-slate-300">
          <div className="mx-auto h-16 w-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
            <User className="h-8 w-8 text-slate-400" />
          </div>
          <h3 className="mt-2 text-lg font-medium text-slate-900">No hay pacientes</h3>
          <p className="mt-1 text-slate-500">Comienza creando un nuevo paciente para gestionar su historial.</p>
          <div className="mt-6">
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-lg text-blue-700 bg-blue-50 hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              <Plus className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
              Crear Paciente
            </button>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPatients.map((patient, index) => (
            <Link 
              key={patient.id} 
              href={`/dashboard/patients/${patient.id}`}
              className="group relative block"
            >
              <div 
                className="glass-panel rounded-2xl p-6 h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border border-white/50 group-hover:border-blue-200/50"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-600 font-bold text-lg shadow-inner">
                    {patient.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex items-center text-xs font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded-full border border-slate-100">
                    Expediente
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-slate-800 mb-1 group-hover:text-blue-600 transition-colors line-clamp-1">
                  {patient.name}
                </h3>
                
                <div className="space-y-2 mt-4">
                  <div className="flex items-center text-sm text-slate-500">
                    <Mail className="h-4 w-4 mr-2 text-slate-400" />
                    <span className="truncate">{patient.email || "Sin correo"}</span>
                  </div>
                  <div className="flex items-center text-sm text-slate-500">
                    <Phone className="h-4 w-4 mr-2 text-slate-400" />
                    <span>{patient.phone || "Sin teléfono"}</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center">
                  <span className="text-xs font-medium text-slate-400">
                    {new Date(patient.createdAt).toLocaleDateString()}
                  </span>
                  <div className="flex items-center text-blue-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0">
                    Ver detalles <ChevronRight className="h-4 w-4 ml-1" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      <CreatePatientModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchPatients}
      />
    </div>
  );
}
