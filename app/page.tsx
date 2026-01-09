"use client";

import { 
  Droplets, 
  Thermometer, 
  Sun, 
  Wind, 
  Waves, 
  Percent, 
  Activity,
  Leaf
} from "lucide-react";
import SensorCard from "./components/SensorCard";
import RealTimeClock from "./components/RealTimeClock";
import useMqttData from "./hooks/useMqttData"; // Import Hook Paho tadi

export default function Home() {
  
  // 1. PANGGIL DATA DARI INTERNET (HOOK)
  const { waterTemp, airTemp, humidity, waterLevel, lightIntensity } = useMqttData();

  // 2. LOGIKA STATUS WATER LEVEL (Otomatis berdasarkan data)
  const levelNum = parseFloat(waterLevel);
  // Kalau level < 50% = Low Level, sisanya Normal
  const waterStatus = levelNum < 50 ? "Low Level" : "Normal";

  const sensors = [
    { 
      title: "pH Level", 
      value: "7.2", unit: "", status: "Normal", icon: Activity 
    },
    { 
      title: "TDS", 
      value: "820", unit: "ppm", status: "Normal", icon: Droplets 
    },
    { 
      title: "Light Intensity", 
      value: lightIntensity, // Data Realtime
      unit: "lux", 
      status: "Normal", 
      icon: Sun 
    },
    { 
      title: "Air Temperature", 
      value: airTemp, // Data Realtime
      unit: "°C", 
      status: "Normal", 
      icon: Thermometer 
    },
    { 
      title: "Water Temperature", 
      value: waterTemp, // Data Realtime
      unit: "°C", 
      status: parseFloat(waterTemp) > 30 ? "Warning" : "Normal", 
      icon: Waves 
    },
    { 
      title: "Humidity", 
      value: humidity, // Data Realtime
      unit: "%", 
      status: "Normal", 
      icon: Percent 
    },
    { 
      title: "Water Flow", 
      value: "15", unit: "L/min", status: "Active", icon: Wind 
    },
    
    // KHUSUS WATER LEVEL (REALTIME + PROGRESS BAR)
    { 
      title: "Water Level", 
      value: waterLevel, // Data Realtime (Udah persen)
      unit: "%", 
      status: waterStatus, // Status berubah otomatis
      icon: Waves,
      isProgressBar: true 
    },
  ];

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="bg-green-500 rounded-3xl p-8 text-white shadow-lg shadow-green-200 flex items-center justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex items-center gap-6">
          <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-sm">
            <Leaf className="w-10 h-10 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Smart Aquaponic System</h1>
            <RealTimeClock />
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {sensors.map((sensor, index) => (
          // @ts-ignore
          <SensorCard
            key={index}
            title={sensor.title}
            value={sensor.value}
            unit={sensor.unit}
            // @ts-ignore
            status={sensor.status}
            icon={sensor.icon}
            // @ts-ignore
            isProgressBar={sensor.isProgressBar} 
          />
        ))}
      </div>

    </div>
  );
}