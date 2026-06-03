import { useEffect, useRef, useState } from "react";
import { useDetection } from "../../context/DetectionContext";
import { useSettings } from "../../context/SettingsContext"; // ✅ NEW

export default function LiveDetection() {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);

    const [isRunning, setIsRunning] = useState(false);
    const [output, setOutput] = useState(null);
    const [loading, setLoading] = useState(false);

    const { addDetection } = useDetection();
    const { settings } = useSettings(); // ✅ NEW

    // 🎥 Start camera
    useEffect(() => {
        async function startCamera() {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: true,
                });

                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } catch (err) {
                console.error("Camera error:", err);
            }
        }

        startCamera();
    }, []);

    // 📸 Capture frame
    const captureFrame = () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;

        if (!video || video.videoWidth === 0) {
            console.warn("Video not ready yet");
            return null;
        }

        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(video, 0, 0);

        return new Promise((resolve) => {
            canvas.toBlob((blob) => resolve(blob), "image/jpeg");
        });
    };

    // 🚀 Detect + SAVE (MODIFIED to accept confidence safely)
    const handleDetect = async (confidence = 0.5) => {
        if (loading) return; // ✅ prevent overlap

        setLoading(true);

        try {
            const frame = await captureFrame();
            if (!frame) {
                setLoading(false);
                return;
            }

            const formData = new FormData();
            formData.append("file", frame);

            // (optional future use)
            formData.append("confidence", confidence);

            const res = await fetch("http://localhost:8000/predict", {
                method: "POST",
                body: formData,
            });

            const blob = await res.blob();

            const base64 = await new Promise((resolve) => {
                const reader = new FileReader();
                reader.readAsDataURL(blob);
                reader.onloadend = () => resolve(reader.result);
            });

            setOutput(base64);

            const newDetection = {
                id: Date.now(),
                image: base64,
                time: new Date().toLocaleString()
            };

            addDetection(newDetection);

        } catch (err) {
            console.error("Detection error:", err);
        }

        setLoading(false);
    };

    // 🔥 AUTO DETECTION (SAFE ADD)
    useEffect(() => {
        if (!isRunning || !settings.autoDetect) return;

        const interval = setInterval(() => {
            handleDetect(settings.confidence);
        }, settings.interval);

        return () => clearInterval(interval);
    }, [isRunning, settings.autoDetect, settings.interval, settings.confidence]);

    // ▶️ Toggle
    const toggleRun = () => {
        setIsRunning(!isRunning);
    };

    // ❌ Delete result
    const deleteResult = () => {
        setOutput(null);
    };

    return (
        <div className="p-6 text-center">
            <h2 className="text-xl font-bold mb-4">
                Live Pothole Detection
            </h2>

            {/* 🎥 Camera */}
            <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-[400px] mx-auto rounded-lg border"
            />

            <canvas ref={canvasRef} style={{ display: "none" }} />

            {/* 🎮 Controls */}
            <div className="mt-4 flex justify-center gap-4">

                <button
                    onClick={toggleRun}
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                >
                    {isRunning ? "Stop" : "Start"}
                </button>

                <button
                    onClick={() => handleDetect(settings.confidence)}
                    disabled={loading}
                    className="px-4 py-2 bg-green-600 text-white rounded"
                >
                    {loading ? "Detecting..." : "Detect"}
                </button>

                <button
                    onClick={deleteResult}
                    className="px-4 py-2 bg-red-600 text-white rounded"
                >
                    Delete
                </button>
            </div>

            {/* 🖼 Output */}
            {output && (
                <div className="mt-6">
                    <h3 className="font-semibold mb-2">Detection Result</h3>
                    <img
                        src={output}
                        alt="result"
                        className="w-[400px] mx-auto rounded-lg"
                    />
                </div>
            )}
        </div>
    );
}