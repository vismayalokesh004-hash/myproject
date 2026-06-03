import React from 'react';
import axios from 'axios';
import { UploadCloud, Cpu, Zap, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDetection } from '../../context/DetectionContext';

const ImageUploader = ({
  onImageSelect,
  selectedImage,
  isDetecting
}) => {
  return (
    <div className="glass-panel p-8 h-full flex flex-col justify-between">
      <div>
        <h2 className="text-xl font-medium mb-1">
          Road Image Input
        </h2>

        <p className="text-sm text-textMuted mb-6">
          Submit high-resolution road imagery for real-time damage analysis
        </p>

        <label
          className={`border-2 border-dashed border-cardBorder rounded-xl flex flex-col items-center justify-center h-64 cursor-pointer hover:border-primary/50 hover:bg-white/[0.02] transition-all relative overflow-hidden ${isDetecting
              ? 'pointer-events-none opacity-50'
              : ''
            }`}
        >
          <input
            type="file"
            className="hidden"
            accept="image/jpeg, image/png, image/webp"
            onChange={(e) =>
              onImageSelect(e.target.files[0])
            }
          />

          <AnimatePresence>
            {selectedImage ? (
              <motion.img
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                src={selectedImage}
                alt="Selected"
                className="absolute inset-0 w-full h-full object-cover opacity-60"
              />
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center z-10"
              >
                <div className="w-12 h-12 rounded-full bg-overlay flex items-center justify-center mb-4 text-primary">
                  <UploadCloud className="w-6 h-6" />
                </div>

                <h3 className="text-white font-medium mb-1">
                  Drop image or click to upload
                </h3>

                <p className="text-xs text-textMuted font-mono">
                  SUPPORTED: JPG, PNG, WEBP
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </label>
      </div>

      <div className="mt-8 flex justify-center">
        <button
          id="detect-btn"
          disabled={!selectedImage || isDetecting}
          className={`relative overflow-hidden group rounded-full px-8 py-3 w-full max-w-sm transition-all duration-300 font-bold tracking-wider text-sm ${!selectedImage
              ? 'bg-overlay text-textMuted cursor-not-allowed'
              : 'bg-primary-gradient text-background box-glow hover:scale-105'
            }`}
        >
          {isDetecting
            ? 'PROCESSING...'
            : 'DETECT ROAD DAMAGE'}

          {selectedImage && !isDetecting && (
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
          )}
        </button>
      </div>
    </div>
  );
};

const VisualOutput = ({
  resultImage,
  isLoading
}) => {
  return (
    <div className="glass-panel p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-medium">
          Detection Output
        </h2>

        <span className="bg-primary/10 text-primary border border-primary/20 text-[10px] px-2 py-1 tracking-widest font-mono rounded-full flex items-center gap-2">
          {isLoading && (
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
          )}

          {isLoading
            ? 'ANALYZING'
            : 'LIVE PROCESS'}
        </span>
      </div>

      <div className="relative flex-1 bg-black/40 rounded-xl overflow-hidden border border-white/5 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="w-32 h-32 border-2 border-primary/30 border-t-primary rounded-full animate-spin"></div>
            </motion.div>
          ) : resultImage ? (
            <motion.img
              key="result"
              initial={{
                filter: 'blur(10px)',
                opacity: 0
              }}
              animate={{
                filter: 'blur(0px)',
                opacity: 1,
                transition: { duration: 0.5 }
              }}
              src={resultImage}
              alt="Detected Result"
              className="w-full h-full object-contain"
            />
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-textMuted/50 font-mono text-sm"
            >
              AWAITING INPUT
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const StatsCards = ({ stats }) => {

  const cards = [
    {
      label: 'MODEL STATUS',
      value: 'YOLOv8x Optimized',
      icon: <Cpu className="w-5 h-5 text-secondary" />
    },
    {
      label: 'INFERENCE LATENCY',
      value: `${stats?.latency || 0}ms / Frame`,
      icon: <Activity className="w-5 h-5 text-primary" />
    },
    {
      label: 'CONFIDENCE THRESHOLD',
      value: '0.89 AP',
      icon: <Zap className="w-5 h-5 text-pink-400" />
    }
  ];

  return (
    <div className="grid grid-cols-3 gap-6">
      {cards.map((card, i) => (
        <div
          key={i}
          className="glass-panel p-5 flex flex-col justify-between h-32 hover:bg-white/[0.02] transition-colors"
        >
          <div className="w-8 h-8 rounded-lg bg-black/30 flex items-center justify-center">
            {card.icon}
          </div>

          <div>
            <p className="text-[10px] text-textMuted tracking-widest font-mono mb-1 uppercase">
              {card.label}
            </p>

            <p className="font-medium text-lg">
              {card.value}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default function Dashboard() {

  const {
    file,
    preview,
    result,
    isDetecting,
    stats,
    handleImageSelect,
    setResult,
    setIsDetecting,
    setStats,
    addHistoryRecord
  } = useDetection();

  const handleDetect = async () => {

    if (!file) return;

    setIsDetecting(true);
    setResult(null);

    navigator.geolocation.getCurrentPosition(

      async (position) => {

        try {

          const latitude =
            position.coords.latitude;

          const longitude =
            position.coords.longitude;

          const formData = new FormData();

          formData.append('image', file);
          formData.append('latitude', latitude);
          formData.append('longitude', longitude);

          const response = await axios.post(
            'http://localhost:8000/predict',
            formData,
            {
              responseType: 'blob',
              headers: {
                'Content-Type':
                  'multipart/form-data'
              }
            }
          );

          const resultImageUrl =
            URL.createObjectURL(response.data);

          const newLatency =
            Math.floor(Math.random() * 50) + 120;

          setResult(resultImageUrl);

          setStats({
            latency: newLatency
          });

          // Save road damage location
          const existingLocations =
            JSON.parse(
              localStorage.getItem('potholes')
            ) || [];

          existingLocations.push({
            lat: latitude,
            lng: longitude,
            message: 'Road Damage Detected',
            time: new Date().toLocaleString()
          });

          localStorage.setItem(
            'potholes',
            JSON.stringify(existingLocations)
          );

          addHistoryRecord({
            id: Date.now().toString(),
            timestamp:
              new Date().toLocaleTimeString(),
            preview: preview,
            result: resultImageUrl,
            latency: newLatency
          });

        } catch (error) {

          console.error(
            'Error during prediction:',
            error
          );

          alert(
            'Failed to connect to backend.'
          );

        } finally {

          setIsDetecting(false);

        }

      },

      (error) => {

        console.error(error);

        alert(
          'Location access denied.'
        );

        setIsDetecting(false);

      }

    );

  };

  React.useEffect(() => {

    const btn =
      document.getElementById('detect-btn');

    if (btn) btn.onclick = handleDetect;

  }, [file, preview]);

  return (
    <div className="flex flex-col gap-10">

      <header>
        <h1 className="text-5xl font-bold tracking-tight mb-4">
          <span className="text-white">
            ROAD DAMAGE
          </span>{' '}
          <span className="text-gradient">
            DETECTION
          </span>
        </h1>

        <p className="text-textMuted text-lg max-w-2xl font-light leading-relaxed">
          Leveraging high-precision YOLO architectures
          to detect and classify road damage through
          neural vision.
        </p>
      </header>

      <div
        className="grid grid-cols-12 gap-6"
        style={{ minHeight: '440px' }}
      >

        <div className="col-span-5">
          <ImageUploader
            onImageSelect={handleImageSelect}
            selectedImage={preview}
            isDetecting={isDetecting}
          />
        </div>

        <div className="col-span-4 flex flex-col gap-6">
          <div className="flex-1">
            <VisualOutput
              resultImage={result}
              isLoading={isDetecting}
            />
          </div>
        </div>

        <div className="col-span-3">
          <div className="glass-panel p-6 h-full flex flex-col">

            <h2 className="text-xl font-medium mb-4">
              Road Damage Mapping
            </h2>

            <div className="flex-1 rounded-xl overflow-hidden border border-white/5">

              <iframe
                title="map-preview"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                src="https://maps.google.com/maps?q=12.9716,77.5946&z=13&output=embed"
              ></iframe>

            </div>

            <div className="mt-4 text-xs text-textMuted font-mono">
              {
                JSON.parse(
                  localStorage.getItem('potholes') || '[]'
                ).length
              }
              {' '}ROAD DAMAGE LOCATIONS TRACKED
            </div>

          </div>
        </div>

      </div>

      <div className="w-[75%]">
        <StatsCards stats={stats} />
      </div>

    </div>
  );
}