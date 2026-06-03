import React from "react";
import { useDetection } from "../../context/DetectionContext";

const Archive = () => {
  const { detections, deleteDetection, clearDetections } = useDetection();

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Data Archive</h2>

      {/* 🧹 Clear All */}
      {detections.length > 0 && (
        <button
          onClick={clearDetections}
          className="mb-4 px-4 py-2 bg-red-600 text-white rounded"
        >
          Clear All
        </button>
      )}

      {/* 📦 Content */}
      {detections.length === 0 ? (
        <p>No detections yet</p>
      ) : (
        <div className="flex flex-wrap gap-5 mt-5">
          {detections.map((item) => (
            <div
              key={item.id}
              className="border p-3 rounded relative"
            >
              <img
                src={item.image}
                alt="detection"
                className="w-[200px] rounded"
              />

              <p className="mt-2">Pothole Detection</p>
              <small className="text-gray-400">{item.time}</small>

              {/* ❌ Delete button */}
              <button
                onClick={() => deleteDetection(item.id)}
                className="absolute top-1 right-1 bg-red-500 text-white px-2 py-1 text-xs rounded"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Archive;