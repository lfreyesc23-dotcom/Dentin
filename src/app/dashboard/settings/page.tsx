"use client";

import { User, Bell, Shield, CreditCard, Save } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Configuración</h1>
        <p className="mt-1 text-slate-500">Administra tu cuenta y preferencias del sistema.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <nav className="space-y-1">
            <button className="w-full flex items-center px-3 py-2 text-sm font-medium bg-blue-50 text-blue-700 rounded-md">
              <User className="flex-shrink-0 -ml-1 mr-3 h-5 w-5 text-blue-500" />
              <span className="truncate">Perfil</span>
            </button>
            <button className="w-full flex items-center px-3 py-2 text-sm font-medium text-slate-600 rounded-md hover:bg-slate-50 hover:text-slate-900">
              <Bell className="flex-shrink-0 -ml-1 mr-3 h-5 w-5 text-slate-400" />
              <span className="truncate">Notificaciones</span>
            </button>
            <button className="w-full flex items-center px-3 py-2 text-sm font-medium text-slate-600 rounded-md hover:bg-slate-50 hover:text-slate-900">
              <Shield className="flex-shrink-0 -ml-1 mr-3 h-5 w-5 text-slate-400" />
              <span className="truncate">Seguridad</span>
            </button>
            <button className="w-full flex items-center px-3 py-2 text-sm font-medium text-slate-600 rounded-md hover:bg-slate-50 hover:text-slate-900">
              <CreditCard className="flex-shrink-0 -ml-1 mr-3 h-5 w-5 text-slate-400" />
              <span className="truncate">Facturación</span>
            </button>
          </nav>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Section */}
          <div className="glass-panel rounded-2xl p-6">
            <h3 className="text-lg font-medium leading-6 text-slate-900 mb-4">Información del Perfil</h3>
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
              <div className="sm:col-span-6">
                <label className="block text-sm font-medium text-slate-700">Foto de perfil</label>
                <div className="mt-2 flex items-center">
                  <span className="h-12 w-12 rounded-full overflow-hidden bg-slate-100">
                    <User className="h-full w-full text-slate-300" />
                  </span>
                  <button type="button" className="ml-5 bg-white border border-slate-300 rounded-md shadow-sm py-2 px-3 text-sm leading-4 font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                    Cambiar
                  </button>
                </div>
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="first-name" className="block text-sm font-medium text-slate-700">Nombre</label>
                <input type="text" name="first-name" id="first-name" className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-slate-300 rounded-md p-2 border" defaultValue="Dr. Luis" />
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="last-name" className="block text-sm font-medium text-slate-700">Apellido</label>
                <input type="text" name="last-name" id="last-name" className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-slate-300 rounded-md p-2 border" defaultValue="Reyes" />
              </div>

              <div className="sm:col-span-4">
                <label htmlFor="email" className="block text-sm font-medium text-slate-700">Correo electrónico</label>
                <input type="email" name="email" id="email" className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-slate-300 rounded-md p-2 border" defaultValue="luis@dentin.app" />
              </div>

              <div className="sm:col-span-6">
                <label htmlFor="about" className="block text-sm font-medium text-slate-700">Especialidad</label>
                <div className="mt-1">
                  <textarea id="about" name="about" rows={3} className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border border-slate-300 rounded-md p-2" defaultValue="Ortodoncia y Estética Dental"></textarea>
                </div>
                <p className="mt-2 text-sm text-slate-500">Breve descripción de tu práctica profesional.</p>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button type="button" className="bg-blue-600 border border-transparent rounded-md shadow-sm py-2 px-4 inline-flex justify-center text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                <Save className="h-4 w-4 mr-2" />
                Guardar cambios
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
