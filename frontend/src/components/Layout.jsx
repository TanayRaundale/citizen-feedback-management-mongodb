import React, { useState, useEffect } from "react";
import { X, Menu, MessageSquare, History, User, LogOut, Bell } from "lucide-react";
import { Outlet, useNavigate } from "react-router-dom";
import socket from "../utils/socket"; // make sure you have socket.js exporting io instance

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("submit");
  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [notifOpen, setNotifOpen] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));

    if (loggedUser) {
      setUser(loggedUser);

      // Connect socket and join room
      socket.connect();
      socket.emit("join", loggedUser.email);

      // Listen for feedback status updates
      socket.on("feedbackStatusUpdate", (notification) => {
        console.log(notification)
        setNotifications((prev) => [notification, ...prev]);
      });
    }

    return () => {
      socket.off("feedbackStatusUpdate");
      socket.disconnect();
    };
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/userlogin");
  };

  const sidebarItems = [
    { id: "submit", label: "Submit Feedback", icon: MessageSquare, path: "/feedback" },
    { id: "history", label: "View History", icon: History, path: "/history" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className=" lg:hidden fixed top-6 left-6 z-50 bg-white p-3 rounded-xl shadow-lg border border-blue-200 hover:bg-blue-50 transition-all duration-300"
      >
        {sidebarOpen ? <X className="w-6 h-6 text-blue-600" /> : <Menu className="w-6 h-6 text-blue-600" />}
      </button>

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-40 w-80 bg-white/95 backdrop-blur-md shadow-2xl transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-0 border-r border-blue-200`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-8 border-b border-blue-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl flex items-center justify-center">
                  <MessageSquare className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">CitizenVoice</h1>
                  <p className="text-sm text-blue-600">Feedback Portal</p>
                </div>
              </div>

              {/* Notification Bell */}
              {user && (
                <div className="relative">
                  <button onClick={() => setNotifOpen(!notifOpen)} className="p-2 rounded-full hover:bg-blue-50 transition">
                    <Bell className="w-6 h-6 text-blue-600" />
                    {notifications.length > 0 && (
                      <span className="absolute top-0 right-0 w-4 h-4 bg-red-600 rounded-full flex items-center justify-center text-white text-xs">
                        {notifications.length}
                      </span>
                    )}
                  </button>

                  {/* Notification Dropdown */}
                  {notifOpen && (
                    <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg p-4 z-50 max-h-96 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <p className="text-gray-500 text-sm">No notifications yet</p>
                      ) : (
                        <ul className="space-y-2">
                          {notifications.map((notif, idx) => (
                            <li key={idx} className="p-3 bg-blue-50 rounded shadow">
                              <p className="text-sm">{notif.message}</p>
                              <small className="text-gray-400">{new Date(notif.date).toLocaleString()}</small>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* User Info */}
            {user && (
              <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{user.name}</p>
                    <p className="text-sm text-blue-600">{user.email}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-6">
            <div className="space-y-3">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      navigate(item.path);
                      if (window.innerWidth < 1024) setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center space-x-4 px-6 py-4 rounded-xl transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                        : 'text-gray-700 hover:bg-blue-50 hover:text-blue-700'
                    }`}
                  >
                    <Icon className={`w-6 h-6 ${isActive ? 'text-white' : 'text-blue-600'}`} />
                    <span className="font-medium text-lg">{item.label}</span>
                  </button>
                );
              })}

              <button
                onClick={handleLogout}
                className="w-full flex items-center space-x-4 px-6 py-4 rounded-xl text-red-600 hover:bg-red-50 transition-all duration-300"
              >
                <LogOut className="w-6 h-6" />
                <span className="font-medium text-lg">Logout</span>
              </button>
            </div>
          </nav>

          {/* Footer */}
          <div className="p-6 border-t border-blue-200">
            <div className="text-center">
              <p className="text-sm text-gray-500">© 2025 CitizenVoice</p>
              <p className="text-xs text-blue-600 mt-1">Making governance transparent</p>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && window.innerWidth < 1024 && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Main Content */}
      <div className={`lg:ml-80 min-h-screen transition-all duration-300`}>
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
