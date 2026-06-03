import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Bell, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const TopBar = () => {
  const [showNotif, setShowNotif] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const { user, logout } = useAuth();
  const navigate = useNavigate(); // ✅ NEW

  // ✅ Close dropdowns when clicking outside
  useEffect(() => {
    const handleClick = () => {
      setShowNotif(false);
      setShowUserMenu(false);
    };

    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, []);

  return (
    <>
      <header className="h-20 border-b border-cardBorder bg-background/80 backdrop-blur-md sticky top-0 z-10 flex items-center justify-between px-10">

        {/* NAV */}
        <nav className="flex gap-8 h-full items-center">
          {[
            { name: 'DASHBOARD', path: '/' },
            { name: 'HISTORY', path: '/history' },
            { name: 'SETTINGS', path: '/settings' }
          ].map((item) => (
            <NavLink
              to={item.path}
              key={item.name}
              className={({ isActive }) =>
                `text-sm font-semibold tracking-wider h-full flex items-center border-b-2 transition-colors ${isActive
                  ? 'text-primary border-primary'
                  : 'text-textMuted border-transparent hover:text-white'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-6 relative">

          {/* 🔔 NOTIFICATIONS */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowNotif(!showNotif);
                setShowUserMenu(false);
              }}
              className="text-textMuted hover:text-white transition-colors relative"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full box-glow"></span>
            </button>

            {showNotif && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute right-0 mt-3 w-64 bg-[#0B0F17] border border-cardBorder rounded-lg p-4 shadow-lg"
              >
                <p className="text-sm text-textMuted">No notifications yet</p>
              </div>
            )}
          </div>

          {/* 👤 USER MENU */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowUserMenu(!showUserMenu);
                setShowNotif(false);
              }}
              className="w-8 h-8 rounded-full bg-overlay border border-cardBorder flex items-center justify-center text-textMuted hover:text-white transition-colors"
            >
              <User className="w-4 h-4" />
            </button>

            {showUserMenu && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute right-0 mt-3 w-40 bg-[#0B0F17] border border-cardBorder rounded-lg shadow-lg"
              >
                {/* PROFILE */}
                <button
                  onClick={() => {
                    setShowProfile(true);
                    setShowUserMenu(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-textMuted hover:text-white hover:bg-overlay"
                >
                  Profile
                </button>

                {/* LOGOUT */}
                <button
                  onClick={() => {
                    logout();          // clear user
                    navigate('/login'); // 🔥 redirect
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-overlay"
                >
                  Logout
                </button>
              </div>
            )}
          </div>

        </div>
      </header>

      {/* PROFILE MODAL */}
      {showProfile && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-[#0B0F17] border border-cardBorder p-6 rounded-xl w-[350px] text-white">

            <h2 className="text-lg font-semibold mb-4">User Profile</h2>

            <div className="space-y-2 text-sm text-textMuted">
              <p><strong>Name:</strong> {user?.name || "Unknown"}</p>
              <p>
                <strong>Email:</strong>{" "}
                {user?.name ? `${user.name.toLowerCase()}@potholeai.com` : "-"}
              </p>
              <p><strong>Role:</strong> User</p>
            </div>

            <button
              onClick={() => setShowProfile(false)}
              className="mt-6 w-full bg-primary text-black py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default TopBar;