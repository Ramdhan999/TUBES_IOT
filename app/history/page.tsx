"use client";

import { useState } from "react";
import { History as HistoryIcon, Calendar, ChevronDown } from "lucide-react";
import RealTimeClock from "../components/RealTimeClock";
import HistoryChart from "../components/HistoryChart";

// Data Dummy dengan variasi nilai naik-turun
const mockData = {
  pH: [
    { day: "Mon", value: 6.4 },
    { day: "Tue", value: 7.6 },
    { day: "Wed", value: 6.8 },
    { day: "Thu", value: 7.5 },
    { day: "Fri", value: 6.5 },
    { day: "Sat", value: 7.8 },
    { day: "Sun", value: 7.0 },
  ],
  temp: [
    { day: "Mon", value: 22 },
    { day: "Tue", value: 28 },
    { day: "Wed", value: 24 },
    { day: "Thu", value: 29 },
    { day: "Fri", value: 21 },
    { day: "Sat", value: 26 },
    { day: "Sun", value: 23 },
  ],
  tds: [
    { day: "Mon", value: 750 },
    { day: "Tue", value: 900 },
    { day: "Wed", value: 820 },
    { day: "Thu", value: 780 },
    { day: "Fri", value: 950 },
    { day: "Sat", value: 850 },
    { day: "Sun", value: 800 },
  ],
};

export default function HistoryPage() {
  const [activeFilter, setActiveFilter] = useState<"pH" | "temp" | "tds">("pH");

  const currentData = mockData[activeFilter];

  // Kalkulasi statistik otomatis (Min, Max, Average)
  const values = currentData.map((d) => d.value);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const avgVal = (values.reduce((a, b) => a + b, 0) / values.length).toFixed(2);

  // Logika warna dan judul dinamis berdasarkan filter
  let chartTitle = "pH Level History";
  let chartColor = "#22c55e"; // Hijau (Default)

  if (activeFilter === "temp") {
    chartTitle = "Water Temperature History";
    chartColor = "#f97316"; // Orange
  } else if (activeFilter === "tds") {
    chartTitle = "TDS History";
    chartColor = "#06b6d4"; // Cyan
  }

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="bg-green-500 rounded-3xl p-8 text-white shadow-lg shadow-green-200 flex items-center justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex items-center gap-6">
          <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-sm">
            <HistoryIcon className="w-10 h-10 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Sensor History</h1>
            <RealTimeClock />
          </div>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => setActiveFilter("pH")}
          className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
            activeFilter === "pH" ? "bg-green-500 text-white shadow-lg shadow-green-200" : "bg-white text-gray-500 border border-gray-200 hover:bg-gray-50"
          }`}
        >
          pH
        </button>
        <button
          onClick={() => setActiveFilter("temp")}
          className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
            activeFilter === "temp" ? "bg-orange-500 text-white shadow-lg shadow-orange-200" : "bg-white text-gray-500 border border-gray-200 hover:bg-gray-50"
          }`}
        >
          Water Temp
        </button>
        <button
          onClick={() => setActiveFilter("tds")}
          className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
            activeFilter === "tds" ? "bg-cyan-500 text-white shadow-lg shadow-cyan-200" : "bg-white text-gray-500 border border-gray-200 hover:bg-gray-50"
          }`}
        >
          TDS
        </button>
      </div>

      {/* Chart Card */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{chartTitle}</h2>
            <p className="text-gray-400 text-sm mt-1">Last 7 Days Monitoring</p>
          </div>
          
          <button className="flex items-center gap-2 bg-gray-50 border border-gray-200 px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100">
            <Calendar className="w-4 h-4" />
            Last 7 Days
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>

        <div className="mb-8">
           <div className="flex justify-end items-end gap-2 mb-4">
              <span className="text-4xl font-serif font-bold text-gray-800">
                {currentData[currentData.length - 1].value}
              </span>
              <span className="text-green-500 font-bold mb-2 text-sm">Latest</span>
           </div>

           <HistoryChart 
             data={currentData} 
             dataKey="value" 
             color={chartColor} 
           />
        </div>

        <hr className="border-gray-100 mb-8" />

        {/* Statistik */}
        <div className="grid grid-cols-3 text-center">
          <div>
            <p className="text-gray-400 text-sm mb-1">Average</p>
            <p className="text-3xl font-serif font-bold text-gray-800">{avgVal}</p>
          </div>
          <div className="border-l border-r border-gray-100">
            <p className="text-gray-400 text-sm mb-1">Min</p>
            <p className="text-3xl font-serif font-bold text-gray-800">{minVal}</p>
          </div>
          <div>
            <p className="text-gray-400 text-sm mb-1">Max</p>
            <p className="text-3xl font-serif font-bold text-gray-800">{maxVal}</p>
          </div>
        </div>

      </div>
    </div>
  );
}