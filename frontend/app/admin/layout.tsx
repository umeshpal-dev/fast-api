"use client";

import { usePathname } from "next/navigation";

import Sidebar from "@/components/admin/Sidebar";
import AdminHeader from "@/components/admin/AdminHeader";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const pathname = usePathname();

  // LOGIN PAGE
  const isLoginPage =
    pathname === "/admin/login";

  // HIDE SIDEBAR + HEADER
  if (isLoginPage) {
    return <>{children}</>;
  }

  return (

    <div className="bg-gray-100 min-h-screen">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="ml-72">

        {/* Header */}
        <AdminHeader
          title="Admin Panel"
          subtitle="Manage your CMS content"
        />

        {/* Page */}
        <main className="p-8">
          {children}
        </main>

      </div>

    </div>

  );
}