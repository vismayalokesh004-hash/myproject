import React from "react";

import {
  Cpu,
  MapPin,
  Bell,
  Activity,
  Moon,
  Save
} from "lucide-react";

import { motion } from "framer-motion";

import { useSettings } from "../../context/SettingsContext";

export default function Settings() {

  const {
    settings,
    updateSetting,
    saveSettings
  } = useSettings();

  return (

    <div className="flex flex-col gap-8 h-full">

      {/* Header */}
      <header>

        <h1 className="text-4xl font-bold tracking-tight mb-2">

          <span className="text-white">
            System
          </span>{" "}

          <span className="text-gradient">
            Settings
          </span>

        </h1>

        <p className="text-textMuted max-w-2xl font-light">

          Configure AI detection parameters,
          GPS tracking, analytics and
          system preferences.

        </p>

      </header>

      {/* Main Panel */}
      <div className="flex gap-6 flex-1">

        {/* LEFT PANEL */}
        <motion.div

          initial={{ opacity: 0, x: -20 }}

          animate={{ opacity: 1, x: 0 }}

          className="glass-panel w-1/3 p-6 space-y-6"

        >

          {/* Auto Detection */}
          <div className="flex justify-between items-center bg-black/20 p-4 rounded-xl border border-white/5">

            <div className="flex items-center gap-3">

              <Cpu className="text-cyan-400" />

              <div>

                <p className="font-medium">
                  Auto Detection
                </p>

                <p className="text-xs text-textMuted">
                  Automatically run AI detection
                </p>

              </div>

            </div>

            <input
              type="checkbox"
              checked={settings.autoDetect}
              onChange={(e) =>
                updateSetting(
                  "autoDetect",
                  e.target.checked
                )
              }
              className="w-5 h-5"
            />

          </div>

          {/* Detection Interval */}
          <div className="bg-black/20 p-4 rounded-xl border border-white/5">

            <div className="flex items-center gap-3 mb-3">

              <Activity className="text-green-400" />

              <div>

                <p className="font-medium">
                  Detection Interval
                </p>

                <p className="text-xs text-textMuted">
                  Delay between detections
                </p>

              </div>

            </div>

            <input
              className="bg-white/[0.05] p-3 rounded-xl w-full outline-none border border-white/10"
              type="number"
              value={settings.interval}
              onChange={(e) =>
                updateSetting(
                  "interval",
                  Number(e.target.value)
                )
              }
            />

          </div>

          {/* Confidence */}
          <div className="bg-black/20 p-4 rounded-xl border border-white/5">

            <div className="flex items-center gap-3 mb-3">

              <Bell className="text-yellow-400" />

              <div>

                <p className="font-medium">
                  Confidence Threshold
                </p>

                <p className="text-xs text-textMuted">
                  AI detection sensitivity
                </p>

              </div>

            </div>

            <div className="flex justify-between text-sm mb-2">

              <span className="text-textMuted">
                Accuracy
              </span>

              <span className="text-primary">
                {settings.confidence}
              </span>

            </div>

            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={settings.confidence}
              onChange={(e) =>
                updateSetting(
                  "confidence",
                  Number(e.target.value)
                )
              }
              className="w-full"
            />

          </div>

          {/* GPS */}
          <div className="flex justify-between items-center bg-black/20 p-4 rounded-xl border border-white/5">

            <div className="flex items-center gap-3">

              <MapPin className="text-pink-400" />

              <div>

                <p className="font-medium">
                  GPS Tracking
                </p>

                <p className="text-xs text-textMuted">
                  Enable pothole location tracking
                </p>

              </div>

            </div>

            <input
              type="checkbox"
              checked={settings.locationEnabled}
              onChange={(e) =>
                updateSetting(
                  "locationEnabled",
                  e.target.checked
                )
              }
              className="w-5 h-5"
            />

          </div>

          {/* Dark Mode */}
          <div className="flex justify-between items-center bg-black/20 p-4 rounded-xl border border-white/5">

            <div className="flex items-center gap-3">

              <Moon className="text-blue-400" />

              <div>

                <p className="font-medium">
                  Dark Mode
                </p>

                <p className="text-xs text-textMuted">
                  Futuristic UI theme
                </p>

              </div>

            </div>

            <input
              type="checkbox"
              checked={settings.darkMode || false}
              onChange={(e) =>
                updateSetting(
                  "darkMode",
                  e.target.checked
                )
              }
              className="w-5 h-5"
            />

          </div>

        </motion.div>

        {/* RIGHT PANEL */}
        <motion.div

          initial={{ opacity: 0, x: 20 }}

          animate={{ opacity: 1, x: 0 }}

          className="glass-panel flex-1 flex flex-col justify-center items-center gap-6 p-8"

        >

          <p className="text-textMuted font-mono tracking-widest">

            LIVE CONFIG PREVIEW

          </p>

          {/* Preview Box */}
          <div className="bg-black/30 border border-white/10 rounded-2xl p-8 w-full max-w-md space-y-4">

            <div className="flex justify-between">

              <span className="text-textMuted">
                Auto Detection
              </span>

              <span className="text-primary">
                {settings.autoDetect
                  ? "ON"
                  : "OFF"}
              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-textMuted">
                Interval
              </span>

              <span className="text-white">
                {settings.interval} ms
              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-textMuted">
                Confidence
              </span>

              <span className="text-white">
                {settings.confidence}
              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-textMuted">
                GPS Tracking
              </span>

              <span className="text-white">
                {settings.locationEnabled
                  ? "ENABLED"
                  : "DISABLED"}
              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-textMuted">
                Dark Mode
              </span>

              <span className="text-white">
                {settings.darkMode
                  ? "ON"
                  : "OFF"}
              </span>

            </div>

          </div>

          {/* Save Button */}
          <button
            onClick={saveSettings}
            className="bg-primary-gradient text-black font-semibold px-6 py-3 rounded-xl flex items-center gap-2 hover:scale-105 transition-all duration-300"
          >

            <Save size={18} />

            Save Configuration

          </button>

        </motion.div>

      </div>

    </div>

  );
}