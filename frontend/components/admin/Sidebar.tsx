"use client";

import Link from "next/link";

import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  FileText,
  Folder,
  Tag,
  Settings,
  Sparkles,
  ChevronRight,
} from "lucide-react";

export default function Sidebar() {

  const pathname = usePathname();

  const menus = [
    {
      name: "Dashboard",
      href: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Posts",
      href: "/admin/posts",
      icon: FileText,
    },
    {
      name: "Categories",
      href: "/admin/categories",
      icon: Folder,
    },
    {
      name: "Tags",
      href: "/admin/tags",
      icon: Tag,
    },
    {
      name: "Settings",
      href: "/admin/settings",
      icon: Settings,
    },
  ];

  return (

    <aside className="fixed top-0 left-0 w-72 h-screen bg-white border-r border-gray-200 z-50 flex flex-col">

      {/* LOGO */}
      <div className="h-20 px-6 border-b border-gray-200 flex items-center justify-between">

        <div>

          <div className="flex items-center gap-3">

            <div className="w-11 h-11 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center shadow-md">

              <Sparkles
                size={20}
                className="text-white"
              />

            </div>

            <div>

              <h1 className="text-xl font-bold text-gray-800 tracking-tight">
                AI CMS
              </h1>

              <p className="text-xs text-gray-500">
                Admin Dashboard
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* MENU */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">

        <p className="text-xs uppercase text-gray-400 font-semibold px-3 mb-3 tracking-wider">
          Main Menu
        </p>

        {menus.map((menu) => {

          const Icon = menu.icon;

          const active =
            pathname === menu.href;

          return (

            <Link
              key={menu.name}
              href={menu.href}
              className={`group flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-200 ${
                active
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >

              <div className="flex items-center gap-3">

                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    active
                      ? "bg-white/20"
                      : "bg-gray-100 group-hover:bg-white"
                  }`}
                >

                  <Icon size={19} />

                </div>

                <span className="font-medium">
                  {menu.name}
                </span>

              </div>

              <ChevronRight
                size={16}
                className={`transition ${
                  active
                    ? "opacity-100"
                    : "opacity-0 group-hover:opacity-100"
                }`}
              />

            </Link>

          );
        })}

      </div>

      {/* FOOTER */}
      <div className="p-4 border-t border-gray-200">

        <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-5 text-white">

          <p className="text-sm font-semibold mb-1">
            AI CMS Platform
          </p>

          <p className="text-xs text-blue-100 leading-relaxed">
            Manage your content professionally
            with modern dashboard experience.
          </p>

        </div>

      </div>

    </aside>

  );
}