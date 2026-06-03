import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {

    const [settings, setSettings] = useState({

        apiUrl: "http://localhost:8000",

        confidence: 0.5,

        interval: 2000,

        gps: true,

        autoDetect: true,

        locationEnabled: true,

        darkMode: true

    });

    const [loading, setLoading] = useState(true);

    // Load Settings
    useEffect(() => {

        fetch("http://localhost:8000/settings")

            .then((res) => res.json())

            .then((data) => {

                setSettings(data);

                setLoading(false);

            })

            .catch(() => {

                console.log("Using default settings");

                setLoading(false);

            });

    }, []);

    // Update Single Setting
    const updateSetting = (key, value) => {

        setSettings((prev) => ({

            ...prev,

            [key]: value

        }));

    };

    // Save All Settings
    const saveSettings = async () => {

        try {

            await fetch("http://localhost:8000/settings", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(settings)

            });

            alert("Settings saved successfully 🚀");

        } catch (error) {

            console.error(error);

            alert("Failed to save settings");

        }

    };

    return (

        <SettingsContext.Provider

            value={{

                settings,

                updateSetting,

                saveSettings,

                loading

            }}

        >

            {children}

        </SettingsContext.Provider>

    );

};

export const useSettings = () =>
    useContext(SettingsContext);