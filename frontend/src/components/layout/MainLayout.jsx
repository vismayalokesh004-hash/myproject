import Sidebar from "./Sidebar";
import TopBar from "./TopBar";

export default function MainLayout({ children }) {
  return (
    <div className="flex h-screen bg-transparent">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Area */}
      <div className="flex-1 flex flex-col">

        {/* TopBar */}
        <TopBar />

        {/* Content */}
        <main className="p-6 overflow-y-auto">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl min-h-full">
            {children}
          </div>
        </main>

      </div>
    </div>
  );
}