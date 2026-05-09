import { useState } from "react";
import logo from "../assets/logo.png";

import {
  LayoutDashboard,
  AlertTriangle,
  Brain,
  RefreshCcw,
  Megaphone,
  Leaf,
  Settings,
  Menu,
  User,
} from "lucide-react";

function Sidebar() {
  const [open, setOpen] = useState(true);

  const menus = [
    { name: "Dashboard", icon: <LayoutDashboard size={22} /> },
    { name: "Risk Monitor", icon: <AlertTriangle size={22} /> },
    { name: "AI Analysis", icon: <Brain size={22} /> },
    { name: "Redistribution", icon: <RefreshCcw size={22} /> },
    { name: "Campaigns", icon: <Megaphone size={22} /> },
    { name: "ESG Metrics", icon: <Leaf size={22} /> },
    { name: "Settings", icon: <Settings size={22} /> },
  ];

  return (
    <div
      className={`h-screen bg-[#0f172a] border-r border-gray-800 p-5 pt-8
      relative duration-300 flex flex-col justify-between
      ${open ? "w-[260px]" : "w-[90px]"}`}
    >
      {/* TOP */}
      <div>
        {/* Toggle Button */}
        <button
          onClick={() => setOpen(!open)}
          className="
            absolute -right-4 top-9
            bg-green-500
            p-2
            rounded-full
            cursor-pointer
            hover:bg-green-400
            transition
          "
        >
          <Menu size={18} />
        </button>
        {/* Logo */}
        <div className="flex items-center gap-x-4">
          <img
            src={logo}
            alt="Bravo Logo"
            className="
                w-12
                h-12
                object-contain
                rounded-xl
            "
            />

          {open && (
            <div>
              <h1 className="text-white text-xl font-bold">
                BRAVO AI
              </h1>

              <p className="text-gray-400 text-sm">
                ProfitLoop System
              </p>
            </div>
          )}
        </div>

        {/* Menu */}
        <ul className="pt-10">
          {menus.map((menu, index) => (
            <li
              key={index}
              className="
                flex items-center gap-x-4
                text-gray-300 text-sm
                p-3 rounded-xl
                cursor-pointer
                hover:bg-green-500
                hover:text-black
                transition-all
                mt-2
              "
            >
              {menu.icon}

              {open && (
                <span className="origin-left duration-200">
                  {menu.name}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* PROFILE */}
      <div className="bg-[#111827] p-3 rounded-2xl flex items-center gap-3 border border-gray-700">

        <div className="bg-green-500 p-3 rounded-xl">
          <User size={20} className="text-black" />
        </div>

        {open && (
          <div>
            <h2 className="text-white font-semibold">
              Admin
            </h2>

            <p className="text-gray-400 text-sm">
              bravo@ai.az
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Sidebar;