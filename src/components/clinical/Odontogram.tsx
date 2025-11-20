"use client";

import { useState, useEffect } from "react";
import { Loader2, Save, AlertCircle } from "lucide-react";

interface ToothCondition {
  toothNumber: number;
  condition: "healthy" | "caries" | "missing" | "crown" | "endodontics" | "implant";
  notes?: string;
}

interface OdontogramProps {
  patientId: string;
}

const TOOTH_CONDITIONS = [
  { id: "healthy", label: "Sano", color: "fill-white" },
  { id: "caries", label: "Caries", color: "fill-red-400" },
  { id: "missing", label: "Ausente", color: "fill-slate-800" },
  { id: "crown", label: "Corona", color: "fill-yellow-400" },
  { id: "endodontics", label: "Endodoncia", color: "fill-blue-400" },
  { id: "implant", label: "Implante", color: "fill-purple-400" },
] as const;

const Tooth = ({ number, condition, onClick }: { number: number, condition: string, onClick: () => void }) => {
  const conditionConfig = TOOTH_CONDITIONS.find(c => c.id === condition) || TOOTH_CONDITIONS[0];
  
  return (
    <div className="flex flex-col items-center cursor-pointer group relative" onClick={onClick}>
      <span className="text-[10px] font-medium text-slate-400 mb-1 transition-colors group-hover:text-blue-500">{number}</span>
      <div className="relative">
        <svg 
          viewBox="0 0 100 100" 
          className={`w-9 h-11 md:w-12 md:h-14 drop-shadow-sm transition-all duration-300 ease-out group-hover:scale-110 group-hover:drop-shadow-md ${conditionConfig.color} stroke-slate-300 stroke-[3]`}
        >
          {/* More organic Molar Shape */}
          <path d="M20,35 Q15,10 40,10 Q50,15 60,10 Q85,10 80,35 Q85,55 80,75 Q75,95 50,90 Q25,95 20,75 Q15,55 20,35 Z M35,35 Q50,45 65,35" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {/* Glow effect for active conditions */}
        {condition !== 'healthy' && (
          <div className={`absolute inset-0 blur-md opacity-40 ${conditionConfig.color.replace('fill-', 'bg-')} -z-10 rounded-full transform scale-75`}></div>
        )}
      </div>
    </div>
  );
};

export function Odontogram({ patientId }: OdontogramProps) {
  const [teeth, setTeeth] = useState<Record<number, ToothCondition>>({});
  const [loading, setLoading] = useState(true);
  const [selectedTooth, setSelectedTooth] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [is3DView, setIs3DView] = useState(false);

  useEffect(() => {
    fetchOdontogram();
  }, [patientId]);

  const fetchOdontogram = async () => {
    try {
      const res = await fetch(`/api/patients/${patientId}/odontogram`);
      const data = await res.json();
      const teethMap: Record<number, ToothCondition> = {};
      data.forEach((t: any) => {
        teethMap[t.toothNumber] = t;
      });
      setTeeth(teethMap);
    } catch (error) {
      console.error("Error fetching odontogram:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleToothClick = (number: number) => {
    setSelectedTooth(number);
  };

  const handleConditionChange = async (condition: string) => {
    if (!selectedTooth) return;

    setSaving(true);
    try {
      const res = await fetch(`/api/patients/${patientId}/odontogram`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toothNumber: selectedTooth,
          condition,
        }),
      });

      if (res.ok) {
        setTeeth(prev => ({
          ...prev,
          [selectedTooth]: { toothNumber: selectedTooth, condition: condition as any }
        }));
        setSelectedTooth(null);
      }
    } catch (error) {
      console.error("Error saving tooth:", error);
    } finally {
      setSaving(false);
    }
  };

  const renderQuadrant = (numbers: number[]) => (
    <div className="flex gap-1 md:gap-2">
      {numbers.map(num => (
        <Tooth 
          key={num} 
          number={num} 
          condition={teeth[num]?.condition || "healthy"} 
          onClick={() => handleToothClick(num)} 
        />
      ))}
    </div>
  );

  if (loading) return <div className="flex justify-center p-10"><Loader2 className="animate-spin text-blue-600 w-8 h-8" /></div>;

  return (
    <div className="glass-panel p-4 md:p-8 rounded-2xl transition-all hover:shadow-lg">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            Odontograma Interactivo
            <button 
              onClick={() => setIs3DView(!is3DView)}
              className={`px-2 py-0.5 rounded-full text-xs font-medium transition-all ${is3DView ? 'bg-blue-600 text-white shadow-md' : 'bg-blue-100 text-blue-700 hover:bg-blue-200'}`}
            >
              {is3DView ? '2D View' : '3D View'}
            </button>
          </h3>
          <p className="text-sm text-slate-500 mt-1">Haga clic en un diente para actualizar su estado clínico.</p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs bg-slate-50/50 p-2 rounded-lg border border-slate-100">
          {TOOTH_CONDITIONS.map(c => (
            <div key={c.id} className="flex items-center gap-1.5 px-2 py-1 rounded-md hover:bg-white hover:shadow-sm transition-all">
              <div className={`w-3 h-3 rounded-full shadow-sm ${c.color.replace('fill-', 'bg-')}`}></div>
              <span className="font-medium text-slate-600">{c.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto pb-4 -mx-4 px-4 md:mx-0 md:px-0">
        <div 
          className={`flex flex-col items-center gap-10 relative py-8 min-w-[500px] md:min-w-0 transition-all duration-700 ${is3DView ? 'perspective-[1000px]' : ''}`}
        >
          {/* Upper Jaw */}
          <div 
            className={`flex gap-2 md:gap-8 border-b border-slate-100 pb-8 relative transition-all duration-700 ${is3DView ? 'rotate-x-12 scale-95' : ''}`}
            style={is3DView ? { transform: 'rotateX(20deg) scale(0.95)', transformStyle: 'preserve-3d' } : {}}
          >
            <div className="absolute -left-8 md:-left-12 top-1/2 -translate-y-1/2 text-[10px] md:text-xs font-bold text-slate-300 -rotate-90 tracking-widest uppercase">Maxilar Superior</div>
            {renderQuadrant([18, 17, 16, 15, 14, 13, 12, 11])}
            <div className="w-px h-12 bg-slate-200 self-center mx-1 md:mx-2"></div>
            {renderQuadrant([21, 22, 23, 24, 25, 26, 27, 28])}
          </div>

          {/* Lower Jaw */}
          <div 
            className={`flex gap-2 md:gap-8 relative transition-all duration-700 ${is3DView ? '-rotate-x-12 scale-95' : ''}`}
            style={is3DView ? { transform: 'rotateX(-20deg) scale(0.95)', transformStyle: 'preserve-3d' } : {}}
          >
            <div className="absolute -left-8 md:-left-12 top-1/2 -translate-y-1/2 text-[10px] md:text-xs font-bold text-slate-300 -rotate-90 tracking-widest uppercase">Mandíbula</div>
            {renderQuadrant([48, 47, 46, 45, 44, 43, 42, 41])}
            <div className="w-px h-12 bg-slate-200 self-center mx-1 md:mx-2"></div>
            {renderQuadrant([31, 32, 33, 34, 35, 36, 37, 38])}
          </div>
        </div>
      </div>

      {/* Selection Modal/Popover */}
        {selectedTooth && (
          <>
            <div className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm" onClick={() => setSelectedTooth(null)}></div>
            <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-xl p-5 rounded-2xl shadow-2xl border border-white/50 z-50 w-72 animate-fade-in-up">
              <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-3">
                <div>
                  <h4 className="font-bold text-lg text-slate-800">Diente {selectedTooth}</h4>
                  <p className="text-xs text-slate-500">Seleccione condición clínica</p>
                </div>
                <button onClick={() => setSelectedTooth(null)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-400 transition-colors">✕</button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {TOOTH_CONDITIONS.map(c => (
                  <button
                    key={c.id}
                    onClick={() => handleConditionChange(c.id)}
                    disabled={saving}
                    className={`text-sm p-3 rounded-xl border text-left transition-all duration-200 flex items-center gap-3 group ${
                      teeth[selectedTooth]?.condition === c.id 
                        ? 'border-blue-500 bg-blue-50 shadow-inner' 
                        : 'border-slate-100 hover:border-blue-200 hover:bg-white hover:shadow-md'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full shadow-sm group-hover:scale-110 transition-transform ${c.color.replace('fill-', 'bg-')}`}></div>
                    <span className="font-medium text-slate-700">{c.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
  );
}
