"use client";

import { useEffect, useRef, useState } from "react";
import { logout } from "@/lib/auth";
import { User } from "lucide-react";

export default function UserMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={menuRef}>

      {/* Avatar Button */}
      <button
        onClick={() => setOpen(!open)}
        className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center hover:opacity-90"
      >
        <User size={20} />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-3 w-48 bg-white border rounded-xl shadow-lg overflow-hidden z-50">

          <a
            href="/admin/profile"
            className="block px-4 py-3 text-sm hover:bg-gray-100"
          >
            Profile
          </a>

          <button
            onClick={logout}
            className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50"
          >
            Logout
          </button>

        </div>
      )}

    </div>
  );
}