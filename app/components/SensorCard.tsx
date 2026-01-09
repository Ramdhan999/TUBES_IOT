import { LucideIcon } from "lucide-react";

interface SensorCardProps {
  title: string;
  value: string | number;
  unit: string;
  status: "Normal" | "Warning" | "Danger" | "Active"; // Ditambah Active buat flow
  icon: LucideIcon;
  isProgressBar?: boolean; // Fitur baru (opsional)
}

export default function SensorCard({ 
  title, 
  value, 
  unit, 
  status, 
  icon: Icon, 
  isProgressBar = false // Default mati
}: SensorCardProps) {
  
  // Logika Warna Progress Bar: < 50 Merah, >= 50 Cyan (Biru Muda)
  const numValue = parseFloat(value.toString());
  const barColor = numValue < 50 ? "bg-red-500" : "bg-cyan-400";
  const textColor = numValue < 50 ? "text-red-500" : "text-cyan-500";

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      
      {/* HEADER: Icon & Judul */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
          
          {/* KONDISI 1: TAMPILAN BIASA (ANGKA BESAR) */}
          {/* Hanya muncul kalau BUKAN progress bar */}
          {!isProgressBar && (
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-3xl font-bold text-gray-800">{value}</span>
              <span className="text-gray-400 text-sm font-medium">{unit}</span>
            </div>
          )}
        </div>
        
        <div className="p-2 rounded-lg bg-green-50">
          <Icon className="w-6 h-6 text-green-500" />
        </div>
      </div>

      {/* KONDISI 2: TAMPILAN PROGRESS BAR (KHUSUS WATER LEVEL) */}
      {/* Hanya muncul kalau isProgressBar = true */}
      {isProgressBar && (
        <div className="mb-4">
          <div className="flex justify-end mb-1">
            <span className={`text-lg font-bold ${textColor}`}>
              {value}%
            </span>
          </div>
          {/* Background Abu */}
          <div className="w-full bg-gray-200 rounded-full h-3">
            {/* Isi Bar Berwarna */}
            <div 
              className={`h-3 rounded-full transition-all duration-500 ${barColor}`} 
              style={{ width: `${numValue}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* FOOTER: STATUS */}
      <div className="flex items-center gap-2">
        <span className={`w-2 h-2 rounded-full animate-pulse ${
          // Kalau mode bar: warna ngikut bar. Kalau biasa: hijau.
          isProgressBar ? (numValue < 50 ? 'bg-red-500' : 'bg-cyan-400') : 'bg-green-500'
        }`}></span>
        
        <span className={`text-sm font-medium ${
           isProgressBar ? (numValue < 50 ? 'text-red-500' : 'text-cyan-500') : 'text-green-600'
        }`}>
          {status}
        </span>
      </div>
    </div>
  );
}