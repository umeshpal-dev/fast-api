"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import {
  User,
  Mail,
 ShieldCheck,
  Hash,
  ArrowLeft,
  Sparkles,
  BadgeCheck,
  Calendar,
} from "lucide-react";

export default function ProfilePage() {

  const [user, setUser] =
    useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    fetchProfile();
  }, []);

  async function fetchProfile() {

    try {

      const token = document.cookie
        .split("; ")
        .find((row) =>
          row.startsWith("token=")
        )
        ?.split("=")[1];

      const res = await fetch(
        "http://127.0.0.1:8000/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) {
        throw new Error(
          "Failed to load profile"
        );
      }

      const data = await res.json();

      setUser(data);

    } catch (err) {

      console.error(err);

      setError(
        "Unable to load profile"
      );

    } finally {

      setLoading(false);

    }
  }

  // =====================================
  // LOADING
  // =====================================
  if (loading) {

    return (

      <div className="min-h-screen bg-[#f4f7fb] flex items-center justify-center">

        <div className="bg-white border border-gray-200 rounded-[28px] px-10 py-8 shadow-sm">

          <div className="flex items-center gap-4">

            <div className="w-5 h-5 border-[3px] border-blue-600 border-t-transparent rounded-full animate-spin" />

            <p className="text-lg font-semibold text-gray-700">
              Loading profile...
            </p>

          </div>

        </div>

      </div>

    );
  }

  // =====================================
  // ERROR
  // =====================================
  if (error) {

    return (

      <div className="min-h-screen bg-[#f4f7fb] flex items-center justify-center px-6">

        <div className="bg-white border border-red-200 rounded-[32px] p-10 max-w-md text-center shadow-sm">

          <div className="w-20 h-20 mx-auto rounded-full bg-red-100 flex items-center justify-center mb-6">

            <ShieldCheck
              size={34}
              className="text-red-600"
            />

          </div>

          <h2 className="text-2xl font-black text-gray-900">
            Something went wrong
          </h2>

          <p className="text-gray-500 mt-3">
            {error}
          </p>

          <Link
            href="/admin/dashboard"
            className="inline-flex items-center gap-2 mt-8 bg-gray-900 text-white px-5 py-3 rounded-2xl hover:opacity-90 transition"
          >

            <ArrowLeft size={18} />

            Back to Dashboard

          </Link>

        </div>

      </div>

    );
  }

  return (

    <div className="min-h-screen bg-[#f4f7fb]">

      {/* HEADER */}
      <div className="bg-white border-b border-gray-200">

        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

          {/* LEFT */}
          <div>

            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">

              <Sparkles size={15} />

              Admin Profile

            </div>

            <h1 className="text-5xl font-black text-gray-900 leading-tight">
              My Account
            </h1>

            <p className="text-gray-500 text-lg mt-3">
              View and manage your administrator information
            </p>

          </div>

          {/* RIGHT */}
          <Link
            href="/admin/dashboard"
            className="inline-flex items-center justify-center gap-2 h-14 px-6 rounded-2xl border border-gray-300 bg-white hover:bg-gray-100 transition font-semibold"
          >

            <ArrowLeft size={18} />

            Back Dashboard

          </Link>

        </div>

      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid xl:grid-cols-3 gap-8">

          {/* LEFT SIDEBAR */}
          <div className="space-y-8">

            {/* PROFILE CARD */}
            <div className="bg-white rounded-[32px] border border-gray-200 shadow-sm overflow-hidden">

              {/* TOP BG */}
              <div className="h-32 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600" />

              <div className="px-8 pb-8 relative">

                {/* AVATAR */}
                <div className="w-32 h-32 rounded-full bg-white shadow-xl border-[6px] border-white absolute -top-16 left-8 flex items-center justify-center">

                  <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white">

                    <User size={52} />

                  </div>

                </div>

                {/* CONTENT */}
                <div className="pt-20">

                  <div className="flex items-center gap-2">

                    <h2 className="text-3xl font-black text-gray-900">

                      {user?.name || "Administrator"}

                    </h2>

                    <BadgeCheck
                      size={22}
                      className="text-blue-600"
                    />

                  </div>

                  <p className="text-gray-500 mt-2">
                    {user?.email}
                  </p>

                  {/* STATUS */}
                  <div className="mt-6 flex items-center gap-2 bg-green-50 text-green-700 px-4 py-3 rounded-2xl border border-green-100 w-fit font-semibold text-sm">

                    <ShieldCheck size={16} />

                    Active Administrator

                  </div>

                </div>

              </div>

            </div>

            {/* QUICK INFO */}
            <div className="bg-white rounded-[32px] border border-gray-200 shadow-sm p-8">

              <h3 className="text-xl font-black text-gray-900 mb-6">
                Account Summary
              </h3>

              <div className="space-y-5">

                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-3">

                    <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center">

                      <Hash size={20} />

                    </div>

                    <div>

                      <p className="text-sm text-gray-500">
                        User ID
                      </p>

                      <p className="font-bold text-gray-900">
                        #{user?.id}
                      </p>

                    </div>

                  </div>

                </div>

                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-3">

                    <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center">

                      <ShieldCheck size={20} />

                    </div>

                    <div>

                      <p className="text-sm text-gray-500">
                        Role
                      </p>

                      <p className="font-bold text-gray-900">
                        Administrator
                      </p>

                    </div>

                  </div>

                </div>

                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-3">

                    <div className="w-12 h-12 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center">

                      <Calendar size={20} />

                    </div>

                    <div>

                      <p className="text-sm text-gray-500">
                        Status
                      </p>

                      <p className="font-bold text-gray-900">
                        Active
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* RIGHT CONTENT */}
          <div className="xl:col-span-2">

            <div className="bg-white rounded-[32px] border border-gray-200 shadow-sm p-8 lg:p-10">

              <div className="flex items-center justify-between mb-10">

                <div>

                  <h2 className="text-3xl font-black text-gray-900">
                    Personal Information
                  </h2>

                  <p className="text-gray-500 mt-2">
                    Your account details and administrator data
                  </p>

                </div>

              </div>

              {/* FORM GRID */}
              <div className="grid md:grid-cols-2 gap-7">

                {/* NAME */}
                <div>

                  <label className="text-sm font-bold text-gray-500 uppercase tracking-wide">
                    Full Name
                  </label>

                  <div className="mt-3 h-16 rounded-2xl border border-gray-200 bg-gray-50 px-5 flex items-center gap-4">

                    <User
                      size={20}
                      className="text-gray-400"
                    />

                    <span className="text-gray-900 font-semibold text-lg">
                      {user?.name || "Administrator"}
                    </span>

                  </div>

                </div>

                {/* EMAIL */}
                <div>

                  <label className="text-sm font-bold text-gray-500 uppercase tracking-wide">
                    Email Address
                  </label>

                  <div className="mt-3 h-16 rounded-2xl border border-gray-200 bg-gray-50 px-5 flex items-center gap-4">

                    <Mail
                      size={20}
                      className="text-gray-400"
                    />

                    <span className="text-gray-900 font-semibold text-lg">
                      {user?.email}
                    </span>

                  </div>

                </div>

                {/* USER ID */}
                <div>

                  <label className="text-sm font-bold text-gray-500 uppercase tracking-wide">
                    User ID
                  </label>

                  <div className="mt-3 h-16 rounded-2xl border border-gray-200 bg-gray-50 px-5 flex items-center gap-4">

                    <Hash
                      size={20}
                      className="text-gray-400"
                    />

                    <span className="text-gray-900 font-semibold text-lg">
                      #{user?.id}
                    </span>

                  </div>

                </div>

                {/* ROLE */}
                <div>

                  <label className="text-sm font-bold text-gray-500 uppercase tracking-wide">
                    Access Role
                  </label>

                  <div className="mt-3 h-16 rounded-2xl border border-gray-200 bg-gray-50 px-5 flex items-center gap-4">

                    <ShieldCheck
                      size={20}
                      className="text-gray-400"
                    />

                    <span className="text-gray-900 font-semibold text-lg">
                      Super Administrator
                    </span>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}