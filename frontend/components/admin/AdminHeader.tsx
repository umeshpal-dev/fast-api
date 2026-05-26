"use client";

import UserMenu from "@/components/UserMenu";

import {
  Bell,
  Search,
} from "lucide-react";

type Props = {
  title: string;
  subtitle?: string;
};

export default function AdminHeader({
  title,
  subtitle,
}: Props) {

  return (

    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-200">

      <div className="h-20 px-8 flex items-center justify-between">

        {/* LEFT */}
        <div>

          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">
            {title}
          </h1>

          {subtitle && (

            <p className="text-gray-500 text-sm mt-1">
              {subtitle}
            </p>

          )}

        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">

          {/* SEARCH */}
          <div className="hidden lg:flex items-center bg-gray-100 rounded-2xl px-4 h-12 w-80">

            <Search
              size={18}
              className="text-gray-400"
            />

            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none px-3 w-full text-sm"
            />

          </div>

          {/* NOTIFICATION */}
          <button className="relative w-12 h-12 rounded-2xl bg-gray-100 hover:bg-gray-200 transition flex items-center justify-center">

            <Bell
              size={20}
              className="text-gray-700"
            />

            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full" />

          </button>

          {/* USER */}
          <div className="pl-2">
            <UserMenu />
          </div>

        </div>

      </div>

    </header>

  );
}