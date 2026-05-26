"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="bg-white border-b shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-bold text-blue-600"
        >
          My Blog
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium">
          <Link
            href="/"
            className={isActive("/") ? "text-blue-600" : "text-gray-700"}
          >
            Home
          </Link>

          <Link
            href="/admin/dashboard"
            className={isActive("/admin/dashboard") ? "text-blue-600" : "text-gray-700"}
          >
            Dashboard
          </Link>

          <Link
            href="/admin/posts/new"
            className={isActive("/admin/posts/new") ? "text-blue-600" : "text-gray-700"}
          >
            Create Post
          </Link>

          <Link
            href="/admin/login"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}