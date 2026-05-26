"use client";

import { useState } from "react";

import {
  Mail,
  Lock,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  PenSquare,
} from "lucide-react";

export default function LoginPage() {

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  // VALIDATION ERRORS
  const [emailError, setEmailError] =
    useState("");

  const [passwordError, setPasswordError] =
    useState("");

  // =====================================
  // VALIDATE FORM
  // =====================================
  function validateForm() {

    let valid = true;

    setEmailError("");
    setPasswordError("");
    setError("");

    // EMAIL EMPTY
    if (!email.trim()) {

      setEmailError(
        "Email is required"
      );

      valid = false;
    }

    // EMAIL FORMAT
    else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email
      )
    ) {

      setEmailError(
        "Enter valid email address"
      );

      valid = false;
    }

    // PASSWORD EMPTY
    if (!password.trim()) {

      setPasswordError(
        "Password is required"
      );

      valid = false;
    }

    // PASSWORD MIN LENGTH
    else if (password.length < 6) {

      setPasswordError(
        "Password must be at least 6 characters"
      );

      valid = false;
    }

    return valid;
  }

  // =====================================
  // LOGIN
  // =====================================
  async function handleLogin() {

    // VALIDATE FIRST
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    setError("");

    try {

      const res = await fetch(
        "http://127.0.0.1:8000/auth/login",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      // INVALID LOGIN
      if (!res.ok) {

        const errData =
          await res.json();

        setError(
          errData.detail ||
            "Invalid email or password"
        );

        setLoading(false);

        return;
      }

      const data =
        await res.json();

      // NO TOKEN
      if (!data.access_token) {

        setError(
          "Login failed. No token received."
        );

        setLoading(false);

        return;
      }

      // SAVE TOKEN
      document.cookie = `token=${data.access_token}; path=/; max-age=86400`;

      // REDIRECT
      window.location.href =
        "/admin/dashboard";

    } catch (err) {

      console.error(err);

      setError(
        "Something went wrong. Please try again."
      );

    } finally {

      setLoading(false);

    }
  }

  return (

    <div className="min-h-screen grid lg:grid-cols-2 bg-white">

      {/* LEFT SIDE */}
      <div className="hidden lg:flex relative overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-700 text-white p-16 flex-col justify-between">

        {/* BLUR EFFECT */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-32 -translate-y-32" />

        <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl translate-x-32 translate-y-32" />

        {/* TOP */}
        <div className="relative z-10">

          <div className="flex items-center gap-3">

            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-xl flex items-center justify-center border border-white/20">

              <PenSquare size={28} />

            </div>

            <div>

              <h1 className="text-3xl font-black">
                AI CMS
              </h1>

              <p className="text-blue-100">
                Modern Publishing Platform
              </p>

            </div>

          </div>

          <div className="mt-20 max-w-xl">

            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm backdrop-blur-xl">

              <Sparkles size={16} />

              AI Powered Content Management

            </div>

            <h2 className="text-6xl leading-tight font-black mt-8">

              Create.

              <br />

              Publish.

              <br />

              Scale.

            </h2>

            <p className="text-lg text-blue-100 mt-8 leading-relaxed">

              Manage your articles, categories,
              tags, and publishing workflow
              from one powerful modern CMS dashboard.

            </p>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="relative z-10 grid grid-cols-2 gap-5">

          <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-3xl p-6">

            <ShieldCheck
              size={30}
              className="mb-4"
            />

            <h3 className="font-bold text-xl">
              Secure Auth
            </h3>

            <p className="text-blue-100 text-sm mt-2">
              JWT protected admin panel
            </p>

          </div>

          <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-3xl p-6">

            <Sparkles
              size={30}
              className="mb-4"
            />

            <h3 className="font-bold text-xl">
              AI Ready
            </h3>

            <p className="text-blue-100 text-sm mt-2">
              Built for modern creators
            </p>

          </div>

        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center justify-center px-6 py-14 bg-[#f8fafc]">

        <div className="w-full max-w-md">

          {/* MOBILE LOGO */}
          <div className="lg:hidden text-center mb-10">

            <div className="w-20 h-20 mx-auto rounded-3xl bg-blue-600 flex items-center justify-center text-white shadow-lg">

              <PenSquare size={34} />

            </div>

            <h1 className="text-4xl font-black text-gray-900 mt-5">
              AI CMS
            </h1>

            <p className="text-gray-500 mt-2">
              Modern Publishing Platform
            </p>

          </div>

          {/* CARD */}
          <div className="bg-white border border-gray-200 shadow-xl rounded-[32px] p-10">

            {/* HEADER */}
            <div className="mb-8">

              <h2 className="text-4xl font-black text-gray-900">
                Welcome Back
              </h2>

              <p className="text-gray-500 mt-3 text-lg">
                Login to access your admin dashboard
              </p>

            </div>

            {/* API ERROR */}
            {error && (

              <div className="mb-6 bg-red-50 border border-red-200 text-red-600 rounded-2xl px-5 py-4 text-sm">

                {error}

              </div>

            )}

            {/* FORM */}
            <div className="space-y-6">

              {/* EMAIL */}
              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-3">

                  Email Address

                </label>

                <div className="relative">

                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => {

                      setEmail(
                        e.target.value
                      );

                      setEmailError("");
                    }}
                    className={`w-full h-14 border rounded-2xl pl-12 pr-4 outline-none focus:ring-4 transition ${
                      emailError
                        ? "border-red-500 focus:ring-red-100"
                        : "border-gray-300 focus:ring-blue-100 focus:border-blue-600"
                    }`}
                  />

                </div>

                {emailError && (

                  <p className="text-red-500 text-sm mt-2">

                    {emailError}

                  </p>

                )}

              </div>

              {/* PASSWORD */}
              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-3">

                  Password

                </label>

                <div className="relative">

                  <Lock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {

                      setPassword(
                        e.target.value
                      );

                      setPasswordError("");
                    }}
                    className={`w-full h-14 border rounded-2xl pl-12 pr-4 outline-none focus:ring-4 transition ${
                      passwordError
                        ? "border-red-500 focus:ring-red-100"
                        : "border-gray-300 focus:ring-blue-100 focus:border-blue-600"
                    }`}
                  />

                </div>

                {passwordError && (

                  <p className="text-red-500 text-sm mt-2">

                    {passwordError}

                  </p>

                )}

              </div>

              {/* BUTTON */}
              <button
                onClick={handleLogin}
                disabled={loading}
                className="w-full h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg transition flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-blue-200"
              >

                {loading
                  ? "Logging in..."
                  : "Login"}

                {!loading && (
                  <ArrowRight size={20} />
                )}

              </button>

            </div>

            {/* FOOTER */}
            <div className="mt-8 pt-6 border-t text-center">

              <p className="text-sm text-gray-500">

                Secure admin authentication powered by JWT

              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}