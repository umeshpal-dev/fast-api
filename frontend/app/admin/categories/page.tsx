"use client";

import { useEffect, useState } from "react";

import {
  FolderKanban,
  Plus,
  Search,
  Sparkles,
  Layers3,
  Hash,
  ChevronRight,
} from "lucide-react";

import toast from "react-hot-toast";

import { api } from "@/lib/api";

export default function CategoriesPage() {

  const [name, setName] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [categories, setCategories] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(false);

  // ====================================
  // FETCH
  // ====================================
  async function fetchCategories() {

    try {

      const res = await api(
        "/categories/"
      );

      setCategories(
        Array.isArray(res)
          ? res
          : []
      );

    } catch (err) {

      console.error(err);

      toast.error(
        "Failed to load categories"
      );

    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  // ====================================
  // CREATE
  // ====================================
  async function submitCategory() {

    if (!name.trim()) {

      toast.error(
        "Category name required"
      );

      return;
    }

    try {

      setLoading(true);

      const res = await api(
        "/categories/",
        {
          method: "POST",
          body: JSON.stringify({
            name,
          }),
        }
      );

      setCategories([
        res,
        ...categories,
      ]);

      setName("");

      toast.success(
        "Category created"
      );

    } catch (err) {

      console.error(err);

      toast.error(
        "Failed to create category"
      );

    } finally {

      setLoading(false);

    }
  }

  // ====================================
  // FILTER
  // ====================================
  const filteredCategories =
    categories.filter((cat) =>
      cat.name
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (

    <div className="p-8 space-y-8">

      {/* ====================================
          HERO SECTION
      ==================================== */}
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 p-10 text-white shadow-2xl">

        {/* GLOW */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

          {/* LEFT */}
          <div>

            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full mb-5 backdrop-blur-md">

              <Sparkles size={16} />

              <span className="text-sm font-medium">
                AI CMS Category Manager
              </span>

            </div>

            <h1 className="text-5xl font-black leading-tight">

              Organize Your
              <br />
              Content Better

            </h1>

            <p className="mt-5 text-blue-100 text-lg max-w-2xl leading-relaxed">

              Create and manage blog categories
              with a modern publishing workflow.

            </p>

          </div>

          {/* RIGHT STATS */}
          <div className="grid grid-cols-2 gap-5">

            {/* CARD */}
            <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-3xl p-6 min-w-[170px]">

              <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-4">

                <FolderKanban size={28} />

              </div>

              <p className="text-blue-100 text-sm">
                Categories
              </p>

              <h2 className="text-4xl font-bold mt-2">
                {categories.length}
              </h2>

            </div>

            {/* CARD */}
            <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-3xl p-6 min-w-[170px]">

              <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-4">

                <Layers3 size={28} />

              </div>

              <p className="text-blue-100 text-sm">
                Content Groups
              </p>

              <h2 className="text-4xl font-bold mt-2">
                Active
              </h2>

            </div>

          </div>

        </div>

      </div>

      {/* ====================================
          MAIN GRID
      ==================================== */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

        {/* ====================================
            LEFT SIDE
        ==================================== */}
        <div className="xl:col-span-2">

          <div className="bg-white border border-gray-200 rounded-[32px] shadow-sm overflow-hidden">

            {/* HEADER */}
            <div className="p-7 border-b bg-gradient-to-b from-gray-50 to-white">

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                <div>

                  <h2 className="text-3xl font-bold text-gray-800">
                    All Categories
                  </h2>

                  <p className="text-gray-500 mt-2">
                    Manage and structure your blog ecosystem
                  </p>

                </div>

                {/* SEARCH */}
                <div className="relative w-full lg:w-96">

                  <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    placeholder="Search categories..."
                    value={search}
                    onChange={(e) =>
                      setSearch(
                        e.target.value
                      )
                    }
                    className="w-full border border-gray-200 bg-gray-50 rounded-2xl pl-12 pr-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                  />

                </div>

              </div>

            </div>

            {/* EMPTY */}
            {filteredCategories.length === 0 && (

              <div className="p-20 text-center">

                <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-6">

                  <FolderKanban
                    size={42}
                    className="text-blue-600"
                  />

                </div>

                <h2 className="text-3xl font-bold text-gray-800">
                  No Categories Yet
                </h2>

                <p className="text-gray-500 mt-3 text-lg">
                  Start by creating your first category
                </p>

              </div>

            )}

            {/* LIST */}
            <div>

              {filteredCategories.map((cat) => (

                <div
                  key={cat.id}
                  className="group px-7 py-6 border-b last:border-0 hover:bg-gray-50 transition"
                >

                  <div className="flex items-center justify-between">

                    {/* LEFT */}
                    <div className="flex items-center gap-5">

                      <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">

                        <Hash
                          size={24}
                          className="text-blue-700"
                        />

                      </div>

                      <div>

                        <h3 className="text-xl font-bold text-gray-800">
                          {cat.name}
                        </h3>

                        <p className="text-gray-500 mt-1">
                          /category/{cat.slug}
                        </p>

                      </div>

                    </div>

                    {/* RIGHT */}
                    <div className="flex items-center gap-4">

                      <div className="text-right">

                        <p className="text-sm text-gray-400">
                          Category ID
                        </p>

                        <p className="font-semibold text-gray-700">
                          #{cat.id}
                        </p>

                      </div>

                      <div className="w-11 h-11 rounded-2xl border bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition">

                        <ChevronRight
                          size={18}
                          className="text-gray-600"
                        />

                      </div>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* ====================================
            RIGHT SIDEBAR
        ==================================== */}
        <div>

          <div className="sticky top-24 bg-white border border-gray-200 rounded-[32px] shadow-sm overflow-hidden">

            {/* TOP */}
            <div className="p-8 border-b bg-gradient-to-b from-blue-50 to-white">

              <h2 className="text-3xl font-bold text-gray-800">
                New Category
              </h2>

              <p className="text-gray-500 mt-2">
                Add a category to organize your content
              </p>

            </div>

            {/* FORM */}
            <div className="p-8">

              <div className="mb-6">

                <label className="block mb-3 text-sm font-semibold text-gray-700">
                  Category Name
                </label>

                <input
                  type="text"
                  placeholder="Technology"
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  className="w-full border border-gray-200 bg-gray-50 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                />

              </div>

              {/* BUTTON */}
              <button
                onClick={submitCategory}
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-95 text-white py-4 rounded-2xl font-semibold transition shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"
              >

                <Plus size={18} />

                {loading
                  ? "Creating..."
                  : "Create Category"}

              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}