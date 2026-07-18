"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Settings, LogOut, ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";

interface ProfileDropdownProps {
  user: {
    name: string;
    email: string;
  };
  onLogout: () => void;
}

export default function ProfileDropdown({
  user,
  onLogout,
}: ProfileDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const menuItems = [
    {
      icon: User,
      label: "My Profile",
      onClick: () => {
        router.push("/profile");
        setIsOpen(false);
      },
    },
    {
      icon: LogOut,
      label: "Logout",
      onClick: () => {
        onLogout();
        setIsOpen(false);
      },
      danger: true,
    },
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Profile Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-3 pl-1.5 pr-2.5 py-1.5 rounded-full bg-white/90 backdrop-blur border transition-all duration-300 group ${
          isOpen
            ? "border-fixon-primary/40 shadow-fixon-glow"
            : "border-gray-200/80 shadow-sm hover:shadow-md hover:border-fixon-primary/30"
        }`}
      >
        <div className="relative w-9 h-9 bg-fixon-gradient rounded-full flex items-center justify-center ring-2 ring-white shadow-sm">
          <span className="text-white font-semibold text-sm">
            {getInitials(user.name)}
          </span>
          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full ring-2 ring-white" />
        </div>
        <div className="hidden md:block text-left leading-tight pr-1">
          <p className="text-sm font-semibold text-gray-800 truncate max-w-[140px]">
            {user.name}
          </p>
          <p className="text-xs text-gray-500 truncate max-w-[140px]">
            {user.email}
          </p>
        </div>
        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-gray-100 group-hover:bg-fixon-primary/10 transition-colors">
          <ChevronDown
            size={16}
            className={`text-gray-500 group-hover:text-fixon-primary transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </span>
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-60 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50"
          >
            {/* User Info */}
            <div className="relative px-3.5 py-3 bg-fixon-gradient overflow-hidden">
              <div className="absolute -top-6 -right-4 w-16 h-16 rounded-full bg-white/10" />
              <div className="relative flex items-center gap-2.5">
                <div className="w-9 h-9 bg-white/20 backdrop-blur rounded-full flex items-center justify-center ring-1 ring-white/40 shrink-0">
                  <span className="text-white font-bold text-xs">
                    {getInitials(user.name)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    {user.name}
                  </p>
                  <p className="text-xs text-white/80 truncate">{user.email}</p>
                </div>
              </div>
            </div>

            {/* Menu Items */}
            <div className="p-1.5">
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  onClick={item.onClick}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg transition-colors ${
                    item.danger
                      ? "text-red-600 hover:bg-red-50"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span
                    className={`flex items-center justify-center w-7 h-7 rounded-md ${
                      item.danger ? "bg-red-100" : "bg-gray-100"
                    }`}
                  >
                    <item.icon size={15} />
                  </span>
                  <span className="font-medium text-sm">{item.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
