"use client";

import { useState, useEffect } from "react";
import Paho from "paho-mqtt";

// === ⚠️ CONFIG HIVEMQ PRIVATE (ISI PUNYA KAMU DISINI) ===
const MQTT_HOST = "df4b0b2cd73046df9d3a71929b78f42f.s1.eu.hivemq.cloud"; // Ganti sama URL Cluster kamu
const MQTT_PORT = 8884; // Port WSS (Secure)
const MQTT_USER = "Device01"; // Ganti Username
const MQTT_PASS = "Device01"; // Ganti Password
const MQTT_TOPIC = "iot/jajang/#"; 

interface SensorData {
  waterTemp: string;
  airTemp: string;
  humidity: string;
  waterLevel: string;
  lightIntensity: string;
}

export default function useMqttData() {
  const [data, setData] = useState<SensorData>({
    waterTemp: "0",
    airTemp: "0",
    humidity: "0",
    waterLevel: "0",
    lightIntensity: "0",
  });

  useEffect(() => {
    // Bikin ID unik biar ga bentrok
    const clientID = "web-client-" + Math.floor(Math.random() * 10000);
    
    // Setup Client Paho
    const client = new Paho.Client(MQTT_HOST, MQTT_PORT, clientID);

    // Kalau koneksi putus
    client.onConnectionLost = (responseObject) => {
      if (responseObject.errorCode !== 0) {
        console.log("Connection Lost: " + responseObject.errorMessage);
      }
    };

    // Kalau ada pesan masuk dari Arduino
    client.onMessageArrived = (message) => {
      const topic = message.destinationName;
      const msg = message.payloadString;
      
      console.log(`[Paho] ${topic}: ${msg}`);

      setData((prev) => {
        const newData = { ...prev };

        // 1. Water Temp (DS18B20)
        if (topic === "iot/jajang/air_temp") {
          newData.waterTemp = parseFloat(msg).toFixed(1);
        }
        
        // 2. Udara (DHT22) format "T:xx,H:xx"
        else if (topic === "iot/jajang/udara") {
          const parts = msg.split(',');
          if (parts.length === 2) {
             const tempPart = parts[0].split(':')[1];
             const humPart = parts[1].split(':')[1];
             newData.airTemp = parseFloat(tempPart).toFixed(1);
             newData.humidity = parseFloat(humPart).toFixed(0);
          }
        }
        
        // 3. Water Level (Ultrasonic) - RUMUS YANG KAMU MINTA
        else if (topic === "iot/jajang/jarak") {
          const distanceCm = parseFloat(msg);
          
          const JARAK_KOSONG = 100; // Jarak ke dasar (0%)
          const JARAK_PENUH  = 20;  // Jarak ke air (100%)
          const RENTANG = JARAK_KOSONG - JARAK_PENUH; // 80cm

          // Rumus: (100 - Jarak) / 80 * 100
          let level = ((JARAK_KOSONG - distanceCm) / RENTANG) * 100;

          // Batasi biar gak minus atau lebih dari 100
          if (level < 0) level = 0;
          if (level > 100) level = 100;
          
          newData.waterLevel = level.toFixed(0);
        }
        
        // 4. Cahaya (LDR)
        else if (topic === "iot/jajang/cahaya") {
          newData.lightIntensity = msg;
        }

        return newData;
      });
    };

    // CONNECT KE HIVEMQ CLOUD
    client.connect({
      onSuccess: () => {
        console.log("Connected to HiveMQ Private!");
        client.subscribe(MQTT_TOPIC);
      },
      onFailure: (message) => {
        console.log("Connection Failed: " + message.errorMessage);
      },
      userName: MQTT_USER,
      password: MQTT_PASS,
      useSSL: true // Wajib TRUE
    });

    return () => {
      if (client.isConnected()) {
        client.disconnect();
      }
    };
  }, []);

  return data;
}