"use client";

import { useState } from "react";
import { Droplets, Zap, Lightbulb, Fish, Thermometer } from "lucide-react";
import RealTimeClock from "../components/RealTimeClock";
import ControlCard from "../components/ControlCard";

export default function ControlsPage() {
  const [pumpOn, setPumpOn] = useState(false);
  const [pumpAuto, setPumpAuto] = useState(true);

  const [feederAuto, setFeederAuto] = useState(true);

  const [lightOn, setLightOn] = useState(false);
  const [lightAuto, setLightAuto] = useState(true);

  const [regulatorMode, setRegulatorMode] = useState<"off" | "heater" | "cooling">("off");
  const [regulatorAuto, setRegulatorAuto] = useState(false);

  return (
    <div className="space-y-8">
      
      <div className="bg-green-500 rounded-3xl p-8 text-white shadow-lg shadow-green-200 flex items-center justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex items-center gap-6">
          <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-sm">
            <Zap className="w-10 h-10 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">System Controls</h1>
            <RealTimeClock />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <ControlCard
          title="Water Pump"
          icon={Droplets}
          isOn={pumpOn}
          onToggle={() => setPumpOn(!pumpOn)}
          isAuto={pumpAuto}
          onToggleMode={() => setPumpAuto(!pumpAuto)}
          type="switch"
        />

        <ControlCard
          title="Fish Feeder"
          icon={Fish}
          isAuto={feederAuto}
          onToggleMode={() => setFeederAuto(!feederAuto)}
          type="custom"
        >
          <button 
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-bold active:scale-95 transition-transform"
            onClick={() => alert("Feeding Fish... 🐟")}
          >
            Feed Now
          </button>
        </ControlCard>

        <ControlCard
          title="Grow LED Light"
          icon={Lightbulb}
          isOn={lightOn}
          onToggle={() => setLightOn(!lightOn)}
          isAuto={lightAuto}
          onToggleMode={() => setLightAuto(!lightAuto)}
          type="switch"
        />

        <ControlCard
          title="Water Regulator"
          icon={Thermometer}
          
          // LOGIKA ICON: Tetap Hijau kalau salah satu nyala
          isOn={regulatorMode !== "off"} 

          isAuto={regulatorAuto}
          onToggleMode={() => setRegulatorAuto(!regulatorAuto)}
          type="custom"
        >
          {/* TOMBOL HEATER (Balik ke Orange) */}
          <button 
            onClick={() => setRegulatorMode(regulatorMode === "heater" ? "off" : "heater")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
              regulatorMode === "heater" 
                ? "bg-orange-500 text-white shadow-md" // Orange
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            🔥 Heater
          </button>
          
          {/* TOMBOL COOLING (Balik ke Cyan/Biru) */}
          <button 
            onClick={() => setRegulatorMode(regulatorMode === "cooling" ? "off" : "cooling")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
              regulatorMode === "cooling" 
                ? "bg-cyan-500 text-white shadow-md" // Cyan
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            ❄️ Cooling
          </button>
        </ControlCard>

      </div>
    </div>
  );
}