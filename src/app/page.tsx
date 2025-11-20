import Link from "next/link";
import { ArrowRight, ShieldCheck, FileText, MessageCircle, Mail } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-blue-600">Dentin</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/login" className="text-slate-600 hover:text-blue-600 font-medium">
                Iniciar Sesión
              </Link>
              <Link href="/register" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
                Registrarse
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
            Gestión Dental Moderna y Segura
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-500">
            Accede a tus exámenes dentales, gestiona pacientes y envía resultados por WhatsApp y correo electrónico de forma segura.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/dashboard" className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10">
              Ir al Dashboard <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="mt-24 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <ShieldCheck className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-medium text-slate-900">Almacenamiento Seguro</h3>
            <p className="mt-2 text-slate-500">
              Tus exámenes están protegidos en la nube con tecnología Wasabi S3, garantizando seguridad y disponibilidad.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <MessageCircle className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-lg font-medium text-slate-900">Notificaciones WhatsApp</h3>
            <p className="mt-2 text-slate-500">
              Envía resultados y recordatorios directamente al WhatsApp de tus pacientes con un solo clic.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Mail className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-medium text-slate-900">Envío por Correo</h3>
            <p className="mt-2 text-slate-500">
              Comparte expedientes completos y radiografías por correo electrónico de manera profesional.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
