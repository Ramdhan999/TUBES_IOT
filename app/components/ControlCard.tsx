import { LucideIcon } from "lucide-react";

interface ControlCardProps {
  title: string;
  icon: LucideIcon;
  isOn?: boolean;
  onToggle?: () => void;
  isAuto?: boolean;
  onToggleMode?: () => void;
  type?: "switch" | "custom";
  children?: React.ReactNode;
}

export default function ControlCard({ 
  title, 
  icon: Icon, 
  isOn = false, 
  onToggle,
  isAuto = false,
  onToggleMode,
  type = "switch",
  children 
}: ControlCardProps) {
  
  // LOGIKA BARU: 
  // Icon jadi Hijau kalau Saklar Nyala (isOn) ATAU lagi Mode Auto (isAuto)
  const isIconActive = isOn || isAuto;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4 hover:shadow-md transition-shadow relative overflow-hidden">
      
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          {/* Container Icon berubah warna sesuai logika isIconActive */}
          <div className={`p-3 rounded-xl transition-colors duration-300 ${
            isIconActive ? 'bg-green-100' : 'bg-gray-100'
          }`}>
            <Icon className={`w-6 h-6 transition-colors duration-300 ${
              isIconActive ? 'text-green-600' : 'text-gray-500'
            }`} />
          </div>
          <div>
            <h3 className="font-bold text-gray-800">{title}</h3>
            <p className="text-xs font-medium text-gray-400 flex items-center gap-1">
              Mode: 
              <span className={isAuto ? "text-green-500 font-bold" : "text-gray-500"}>
                {isAuto ? "Automatic" : "Manual"}
              </span>
            </p>
          </div>
        </div>

        <button
          onClick={onToggleMode}
          className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border transition-all ${
            isAuto 
              ? "bg-green-500 text-white border-green-500 shadow-sm" 
              : "bg-white text-gray-400 border-gray-200 hover:bg-gray-50"
          }`}
        >
          {isAuto ? "Auto" : "Manual"}
        </button>
      </div>

      <hr className="border-gray-50" />

      <div className={`flex items-center justify-between ${
        isAuto ? "opacity-50 pointer-events-none grayscale" : ""
      }`}>
        <span className="text-sm font-medium text-gray-500">
          {isAuto ? "System Controlled" : "Control"}
        </span>

        {type === "switch" ? (
          <button 
            onClick={onToggle}
            className={`w-14 h-8 flex items-center rounded-full p-1 transition-colors duration-300 ${
              isOn ? "bg-green-500" : "bg-gray-300"
            }`}
          >
            <div className={`bg-white w-6 h-6 rounded-full shadow-md transform transition-transform duration-300 ${
              isOn ? "translate-x-6" : "translate-x-0"
            }`}></div>
          </button>
        ) : (
          <div className="flex gap-2">
            {children}
          </div>
        )}
      </div>

    </div>
  );
}