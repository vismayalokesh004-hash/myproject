import React from 'react';

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid
} from 'recharts';

export default function AnalyticsPage() {

    const potholes =
        JSON.parse(localStorage.getItem('potholes')) || [];

    // Chart Data
    const chartData = potholes.map((item, index) => ({
        name: `P${index + 1}`,
        detections: 1
    }));

    return (
        <div className="flex flex-col gap-8">

            {/* Header */}
            <header>

                <h1 className="text-4xl font-bold tracking-tight mb-2">
                    <span className="text-white">
                        Analytics
                    </span>{' '}

                    <span className="text-gradient">
                        Dashboard
                    </span>
                </h1>

                <p className="text-textMuted">
                    Monitoring road conditions and detection statistics.
                </p>

            </header>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-6">

                <div className="glass-panel p-6">
                    <p className="text-textMuted text-sm">
                        Total Detections
                    </p>

                    <h2 className="text-4xl font-bold text-primary mt-2">
                        {potholes.length}
                    </h2>
                </div>

                <div className="glass-panel p-6">
                    <p className="text-textMuted text-sm">
                        GPS Tracking
                    </p>

                    <h2 className="text-2xl font-bold text-green-400 mt-2">
                        ACTIVE
                    </h2>
                </div>

                <div className="glass-panel p-6">
                    <p className="text-textMuted text-sm">
                        System Status
                    </p>

                    <h2 className="text-2xl font-bold text-cyan-400 mt-2">
                        ONLINE
                    </h2>
                </div>

            </div>

            {/* Chart */}
            <div className="glass-panel p-6">

                <h2 className="text-2xl font-bold mb-6">
                    Detection Analytics
                </h2>

                <div style={{ width: '100%', height: 350 }}>

                    <ResponsiveContainer>

                        <BarChart data={chartData}>

                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis dataKey="name" />

                            <YAxis />

                            <Tooltip />

                            <Bar
                                dataKey="detections"
                                fill="#32f5eb"
                            />

                        </BarChart>

                    </ResponsiveContainer>

                </div>

            </div>

            {/* Detection History */}
            <div className="glass-panel p-6">

                <h2 className="text-2xl font-bold mb-4">
                    Detection History
                </h2>

                <div className="flex flex-col gap-4">

                    {potholes.map((item, index) => (

                        <div
                            key={index}
                            className="bg-black/30 p-4 rounded-xl border border-white/5"
                        >

                            <p className="text-primary font-semibold">
                                Pothole Detected
                            </p>

                            <p className="text-sm text-textMuted mt-1">
                                Latitude:
                                {' '}
                                {item.lat}
                            </p>

                            <p className="text-sm text-textMuted">
                                Longitude:
                                {' '}
                                {item.lng}
                            </p>

                            <p className="text-xs text-gray-400 mt-2">
                                {item.time}
                            </p>

                        </div>

                    ))}

                </div>

            </div>

        </div>
    );
}