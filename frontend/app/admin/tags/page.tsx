"use client";

import { useEffect, useState } from "react";

import { api } from "@/lib/api";

import toast from "react-hot-toast";

import Swal from "sweetalert2";

import {
  Tag,
  Plus,
  Trash2,
  Hash,
  Search,
  Sparkles,
} from "lucide-react";

export default function TagsPage() {

  const [tags, setTags] = useState<any[]>([]);

  const [name, setName] = useState("");

  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchTags();
  }, []);

  // =========================================
  // FETCH TAGS
  // =========================================

  async function fetchTags() {

    try {

      const res = await api("/tags/");

      setTags(
        Array.isArray(res) ? res : []
      );

    } catch (error) {

      console.error(error);

      toast.error(
        "Failed to load tags"
      );

    }
  }

  // =========================================
  // CREATE TAG
  // =========================================

  async function createTag() {

    if (!name.trim()) {

      toast.error(
        "Tag name required"
      );

      return;
    }

    try {

      setLoading(true);

      const newTag = await api("/tags/", {

        method: "POST",

        body: JSON.stringify({
          name,
        }),

      });

      toast.success(
        "Tag created successfully"
      );

      setTags([
        newTag,
        ...tags,
      ]);

      setName("");

    } catch (error) {

      console.error(error);

      toast.error(
        "Failed to create tag"
      );

    } finally {

      setLoading(false);

    }
  }

  // =========================================
  // DELETE TAG
  // =========================================

  async function deleteTag(id: number) {

    const result =
      await Swal.fire({

        title: "Delete Tag?",

        text: "This action cannot be undone.",

        icon: "warning",

        showCancelButton: true,

        confirmButtonColor:
          "#2563eb",

        cancelButtonColor:
          "#ef4444",

        confirmButtonText:
          "Yes, Delete",

        cancelButtonText:
          "Cancel",

        //borderRadius: 20,

      });

    if (!result.isConfirmed)
      return;

    try {

      await api(`/tags/${id}/`, {

        method: "DELETE",

      });


      setTags(
        tags.filter(
          (tag) => tag.id !== id
        )
      );

      toast.success(
        "Tag deleted successfully"
      );

    } catch (error) {

      console.error(error);

      toast.error(
        "Failed to delete tag"
      );

    }
  }

  // =========================================
  // FILTERED TAGS
  // =========================================

  const filteredTags =
    tags.filter((tag) =>
      tag.name
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (

    <div className="p-8">

      {/* HERO */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 rounded-[32px] p-10 mb-8 shadow-xl">

        <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

          {/* LEFT */}
          <div>

            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur px-4 py-2 rounded-full text-white text-sm font-medium mb-5">

              <Sparkles size={16} />

              Tag Management

            </div>

            <h1 className="text-5xl font-bold text-white leading-tight">

              Organize
              <br />
              Your Content

            </h1>

            <p className="text-blue-100 text-lg mt-5 max-w-2xl">

              Create tags to improve blog organization,
              searchability, and content structure.

            </p>

          </div>

          {/* RIGHT CARD */}
          <div className="bg-white/15 backdrop-blur-xl border border-white/20 rounded-3xl p-8 min-w-[260px]">

            <p className="text-blue-100 text-sm">
              Total Tags
            </p>

            <h2 className="text-6xl font-bold text-white mt-2">
              {tags.length}
            </h2>

            <div className="mt-6 flex items-center gap-3 text-white">

              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">

                <Tag size={28} />

              </div>

              <div>

                <p className="font-semibold">
                  Active Tags
                </p>

                <p className="text-sm text-blue-100">
                  Used across blog posts
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* TOP SECTION */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

        {/* CREATE TAG */}
        <div className="xl:col-span-1">

          <div className="bg-white rounded-[28px] border border-gray-200 shadow-sm p-8 sticky top-24">

            <div className="flex items-center gap-3 mb-6">

              <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center">

                <Plus
                  className="text-blue-600"
                  size={26}
                />

              </div>

              <div>

                <h2 className="text-2xl font-bold text-gray-800">
                  Create Tag
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Add new blog tag
                </p>

              </div>

            </div>

            <div className="space-y-5">

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">

                  Tag Name

                </label>

                <input
                  type="text"
                  placeholder="Enter tag name..."
                  value={name}
                  onChange={(e) =>
                    setName(
                      e.target.value
                    )
                  }
                  className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>

              <button
                onClick={createTag}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-semibold transition disabled:opacity-50 flex items-center justify-center gap-2"
              >

                <Plus size={18} />

                {loading
                  ? "Creating..."
                  : "Create Tag"}

              </button>

            </div>

          </div>

        </div>

        {/* TAG LIST */}
        <div className="xl:col-span-2">

          <div className="bg-white rounded-[28px] border border-gray-200 shadow-sm overflow-hidden">

            {/* HEADER */}
            <div className="p-8 border-b bg-gray-50">

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                <div>

                  <h2 className="text-3xl font-bold text-gray-800">
                    All Tags
                  </h2>

                  <p className="text-gray-500 mt-2">
                    Manage and organize your blog tags
                  </p>

                </div>

                {/* SEARCH */}
                <div className="relative w-full lg:w-[320px]">

                  <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    placeholder="Search tags..."
                    value={search}
                    onChange={(e) =>
                      setSearch(
                        e.target.value
                      )
                    }
                    className="w-full border border-gray-200 rounded-2xl pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />

                </div>

              </div>

            </div>

            {/* EMPTY */}
            {filteredTags.length === 0 && (

              <div className="p-16 text-center">

                <div className="flex justify-center mb-5">

                  <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center">

                    <Tag
                      size={42}
                      className="text-blue-600"
                    />

                  </div>

                </div>

                <h3 className="text-3xl font-bold text-gray-800">
                  No Tags Found
                </h3>

                <p className="text-gray-500 mt-3">
                  Create your first tag to organize content
                </p>

              </div>

            )}

            {/* TAG GRID */}
            {filteredTags.length > 0 && (

              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-5">

                {filteredTags.map(
                  (tag) => (

                    <div
                      key={tag.id}
                      className="group relative overflow-hidden border border-gray-200 rounded-3xl p-6 hover:shadow-lg hover:border-blue-200 transition-all duration-300 bg-white"
                    >

                      {/* BG EFFECT */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition" />

                      <div className="relative z-10 flex items-start justify-between">

                        {/* LEFT */}
                        <div>

                          <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-100 to-indigo-100 flex items-center justify-center mb-5">

                            <Hash
                              className="text-blue-600"
                              size={24}
                            />

                          </div>

                          <h3 className="text-2xl font-bold text-gray-800 capitalize">

                            {tag.name}

                          </h3>

                          <p className="text-sm text-gray-500 mt-2">

                            slug:
                            {" "}
                            {tag.slug}

                          </p>

                        </div>

                        {/* DELETE */}
                        <button
                          onClick={() =>
                            deleteTag(
                              tag.id
                            )
                          }
                          className="w-11 h-11 rounded-2xl border border-red-100 hover:bg-red-50 flex items-center justify-center transition"
                        >

                          <Trash2
                            size={18}
                            className="text-red-500"
                          />

                        </button>

                      </div>

                    </div>

                  )
                )}

              </div>

            )}

          </div>

        </div>

      </div>

    </div>
  );
}