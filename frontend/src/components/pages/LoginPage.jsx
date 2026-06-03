import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
    const [name, setName] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = () => {
        login(name || "Admin");
        navigate("/"); // 🚀 redirect after login
    };

    return (
        <div className="h-screen flex items-center justify-center bg-[#06080D] text-white">
            <div className="bg-[#0B0F17] border border-cardBorder p-8 rounded-xl w-[320px]">

                <h2 className="text-xl mb-4 text-center">Login</h2>

                <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2 mb-4 bg-white/[0.05] rounded"
                />

                <button
                    onClick={handleLogin}
                    className="w-full bg-primary text-black py-2 rounded"
                >
                    Enter
                </button>

            </div>
        </div>
    );
}