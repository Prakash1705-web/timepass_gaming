
import { useEffect, useState } from "react";
import Profile from "./Profile";
import Notification from "./Notification";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";

const tabs = [
  { id: "profile", label: "My Profile" },
  { id: "general", label: "General" },
  { id: "notifications", label: "Notifications" },
  { id: "security", label: "Security" },
];

export default function SettingsTab() {



  const location = useLocation();

  const [activeTab, setActiveTab] = useState("profile");

  useEffect(() => {
    const requestedTab = location.state?.activeTab;

    if (
      requestedTab &&
      tabs.some((tab) => tab.id === requestedTab)
    ) {
      setActiveTab(requestedTab);
    }
  }, [location.state]);
  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return <Profile />;

      case "notifications":
        return <Notification />;

      case "general":
        return (
          <div className="text-white">
            <h2 className="text-xl font-semibold">General Settings</h2>
            <p className="mt-2 text-sm text-gray-400">
              Manage your portal preferences and regional settings.
            </p>
          </div>
        );

      case "security":
        return (
          <div className="text-white">
            <h2 className="text-xl font-semibold">Security Settings</h2>
            <p className="mt-2 text-sm text-gray-400">
              Manage your password and account security.
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full">

      {/* Header and Tabs */}
      <div className="mb-6 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div className="shrink-0">
          <h1 className="text-2xl font-bold text-white">
            Settings
          </h1>
          <p className="mt-1 text-sm text-gray-400">
            Manage your account and portal preferences.
          </p>
        </div>

        {/* Tab Navigation */}
        
      <div className="min-w-0 lg:max-w-[75%]">
        <div className="w-full overflow-x-auto overflow-y-hidden scrollbar-hide">
          <div className="flex min-w-max items-center py-2">

            {tabs.map((tab, index) => {
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-pressed={isActive}
                  className={`
                    relative flex h-12 min-w-[130px] items-center
                    justify-center px-7 text-sm font-semibold
                    whitespace-nowrap transition-colors duration-300
                    ${isActive ? "text-white" : "text-gray-400 hover:text-white"}
                    ${index !== 0 ? "-ml-[14px]" : ""}
                  `}
                  style={{
                    clipPath:
                      index === 0
                        ? "polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%)"
                        : "polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%, 16px 50%)",
                    zIndex: isActive ? 20 : tabs.length - index,
                  }}
                >
                  {/* Animated active background */}
                  {isActive && (
                    <motion.span
                      layoutId="activeTabBackground"
                      className="absolute inset-0 bg-gradient-to-r from-red-500 to-orange-500"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      style={{
                        clipPath:
                          index === 0
                            ? "polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%)"
                            : "polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%, 16px 50%)",
                      }}
                    />
                  )}

                  {/* Tab label */}
                  <span className="relative z-10">
                    {tab.label}
                  </span>
                </button>
              );
            })}

          </div>
        </div>
      </div>

      </div>

      {/* Tab Content */}
      <div className="min-h-[300px] rounded-xl border border-white/10 bg-[#191A1E] p-4">
        {renderContent()}
      </div>

    </div>
  );
}
