import React, { createContext, useContext, useState } from 'react';

const DetectionContext = createContext();

export function useDetection() {
  return useContext(DetectionContext);
}

export function DetectionProvider({ children }) {

  // Existing states
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [stats, setStats] = useState({ latency: 142 });

  const [history, setHistory] = useState([]);

  // ✅ Archive system (NO RESET)
  const [detections, setDetections] = useState([]);

  // -------------------------------
  // Existing functions
  // -------------------------------
  const handleImageSelect = (selectedFile) => {
    if (!selectedFile) return;

    setFile(selectedFile);
    const objectUrl = URL.createObjectURL(selectedFile);
    setPreview(objectUrl);
    setResult(null);
  };

  const addHistoryRecord = (record) => {
    setHistory((prev) => [record, ...prev]);
  };

  // -------------------------------
  // Archive functions
  // -------------------------------

  const addDetection = (item) => {
    if (!item || !item.image) return;

    setDetections((prev) => [item, ...prev]);
  };

  const deleteDetection = (id) => {
    setDetections((prev) => prev.filter((d) => d.id !== id));
  };

  const clearDetections = () => {
    setDetections([]);
  };

  // -------------------------------
  // Final value
  // -------------------------------
  const value = {
    file,
    preview,
    result,
    isDetecting,
    stats,
    history,

    setFile,
    setPreview,
    setResult,
    setIsDetecting,
    setStats,

    handleImageSelect,
    addHistoryRecord,

    detections,
    addDetection,
    deleteDetection,
    clearDetections
  };

  return (
    <DetectionContext.Provider value={value}>
      {children}
    </DetectionContext.Provider>
  );
}