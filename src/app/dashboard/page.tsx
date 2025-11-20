import { Users, FileText, Activity, TrendingUp, Calendar } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Panel Principal</h1>
          <p className="mt-2 text-slate-500">Bienvenido de nuevo. Aquí tienes un resumen de tu actividad.</p>
        </div>
        <div className="text-sm text-slate-400 font-medium bg-white/50 px-3 py-1 rounded-full border border-white/60">
          {new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Stat Card 1 */}
        <div className="glass-panel rounded-2xl p-6 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-colors"></div>
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-50 rounded-xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <Users className="h-6 w-6" />
            </div>
            <span className="flex items-center text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
              <TrendingUp className="h-3 w-3 mr-1" /> +12%
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Pacientes</p>
            <h3 className="text-3xl font-bold text-slate-800 mt-1">12</h3>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100">
            <Link href="/dashboard/patients" className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center">
              Ver todos los pacientes <span className="ml-1">→</span>
            </Link>
          </div>
        </div>

        {/* Stat Card 2 */}
        <div className="glass-panel rounded-2xl p-6 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-colors"></div>
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-50 rounded-xl text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
              <FileText className="h-6 w-6" />
            </div>
            <span className="flex items-center text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
              <TrendingUp className="h-3 w-3 mr-1" /> +5%
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Exámenes Realizados</p>
            <h3 className="text-3xl font-bold text-slate-800 mt-1">45</h3>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100">
            <span className="text-sm font-medium text-purple-600 cursor-pointer hover:text-purple-700 flex items-center">
              Ver reportes <span className="ml-1">→</span>
            </span>
          </div>
        </div>

        {/* Stat Card 3 */}
        <div className="glass-panel rounded-2xl p-6 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-orange-500/10 rounded-full blur-2xl group-hover:bg-orange-500/20 transition-colors"></div>
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-50 rounded-xl text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors">
              <Calendar className="h-6 w-6" />
            </div>
            <span className="flex items-center text-xs font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded-full">
              Hoy
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Citas Pendientes</p>
            <h3 className="text-3xl font-bold text-slate-800 mt-1">3</h3>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100">
            <span className="text-sm font-medium text-orange-600 cursor-pointer hover:text-orange-700 flex items-center">
              Gestionar agenda <span className="ml-1">→</span>
            </span>
          </div>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="glass-panel rounded-2xl p-8">
        <h3 className="text-lg font-bold text-slate-800 mb-6">Actividad Reciente</h3>
        <div className="space-y-6">
          {[1, 2, 3].map((_, i) => (
            <div key={i} className="flex items-start gap-4 pb-6 border-b border-slate-100 last:border-0 last:pb-0">
              <div className="w-2 h-2 mt-2 rounded-full bg-blue-500 ring-4 ring-blue-50"></div>
              <div>
                <p className="text-sm font-medium text-slate-800">Nuevo examen subido para <span className="font-bold">Ana García</span></p>
                <p className="text-xs text-slate-500 mt-1">Hace {i * 2 + 5} minutos • Radiografía Panorámica</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
