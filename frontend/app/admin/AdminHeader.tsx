"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { api } from "@/lib/api";

import Swal from "sweetalert2";

import {
  Edit2,
  Trash2,
  Plus,
  FileText,
  Eye,
  Clock3,
  Search,
  TrendingUp,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

export default function Dashboard() {

  const [posts, setPosts] = useState<any[]>([]);

  const [search, setSearch] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {

    try {

      setLoading(true);

      const data = await api("/posts/admin");

      const postsArray = Array.isArray(data)
        ? data
        : data?.items || [];

      setPosts(postsArray);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }
  }

  async function deletePost(id: number) {

    const result = await Swal.fire({
      title: "Delete Post?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Yes, delete",
      cancelButtonText: "Cancel",
      borderRadius: 16,
    });

    if (!result.isConfirmed) return;

    try {

      await api(`/posts/${id}`, {
        method: "DELETE",
      });

      setPosts(
        posts.filter(
          (post) => post.id !== id
        )
      );

      Swal.fire({
        title: "Deleted!",
        text: "Post deleted successfully.",
        icon: "success",
        timer: 1800,
        showConfirmButton: false,
      });

    } catch (error) {

      console.error(error);

      Swal.fire({
        title: "Error!",
        text: "Failed to delete post.",
        icon: "error",
      });

    }
  }

  const filteredPosts = posts.filter(
    (post) =>
      post.title
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

  const publishedPosts =
    posts.filter(
      (post) =>
        post.status === "published"
    );

  const draftPosts =
    posts.filter(
      (post) =>
        post.status === "draft"
    );

  return (

    <div>

      {/* HERO SECTION */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 text-white mb-8 shadow-lg">

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

          {/* LEFT */}
          <div>

            <div className="flex items-center gap-2 mb-3">

              <TrendingUp size={20} />

              <span className="text-sm font-medium text-blue-100">
                AI CMS Dashboard
              </span>

            </div>

            <h1 className="text-4xl font-bold mb-3">
              Welcome Back 👋
            </h1>

            <p className="text-blue-100 text-lg max-w-2xl">
              Manage your posts, categories,
              tags, and content from one
              powerful dashboard.
            </p>

          </div>

          {/* RIGHT */}
          <div className="flex gap-4">

            <Link
              href="/admin/posts/new"
              className="bg-white text-blue-600 hover:bg-blue-50 transition px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 shadow"
            >

              <Plus size={18} />

              Create Post

            </Link>

          </div>

        </div>

      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        {/* TOTAL */}
        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500 text-sm font-medium">
                Total Posts
              </p>

              <h2 className="text-5xl font-bold text-gray-800 mt-3">
                {posts.length}
              </h2>

              <p className="text-green-600 text-sm mt-3 flex items-center gap-1">
                <ArrowUpRight size={15} />
                Content growing
              </p>

            </div>

            <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center">

              <FileText
                size={30}
                className="text-blue-600"
              />

            </div>

          </div>

        </div>

        {/* PUBLISHED */}
        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500 text-sm font-medium">
                Published
              </p>

              <h2 className="text-5xl font-bold text-green-600 mt-3">
                {
                  publishedPosts.length
                }
              </h2>

              <p className="text-gray-500 text-sm mt-3">
                Live on website
              </p>

            </div>

            <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center">

              <Eye
                size={30}
                className="text-green-600"
              />

            </div>

          </div>

        </div>

        {/* DRAFT */}
        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500 text-sm font-medium">
                Drafts
              </p>

              <h2 className="text-5xl font-bold text-yellow-600 mt-3">
                {draftPosts.length}
              </h2>

              <p className="text-gray-500 text-sm mt-3">
                Pending publication
              </p>

            </div>

            <div className="w-16 h-16 rounded-2xl bg-yellow-100 flex items-center justify-center">

              <Clock3
                size={30}
                className="text-yellow-600"
              />

            </div>

          </div>

        </div>

      </div>

      {/* SEARCH + ACTION */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 mb-8">

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

          {/* SEARCH */}
          <div className="relative w-full lg:max-w-md">

            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search posts..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              className="w-full border border-gray-200 rounded-2xl pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          {/* BUTTON */}
          <Link
            href="/admin/posts/new"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-semibold flex items-center justify-center gap-2 transition"
          >

            <Plus size={18} />

            New Post

          </Link>

        </div>

      </div>

      {/* LOADING */}
      {loading && (

        <div className="bg-white rounded-3xl border p-14 text-center shadow-sm">

          <div className="animate-pulse">

            <div className="w-14 h-14 rounded-full bg-blue-100 mx-auto mb-5" />

            <h2 className="text-xl font-semibold text-gray-700">
              Loading Posts...
            </h2>

          </div>

        </div>

      )}

      {/* EMPTY */}
      {!loading &&
        filteredPosts.length === 0 && (

          <div className="bg-white rounded-3xl border shadow-sm p-16 text-center">

            <div className="flex justify-center mb-5">

              <div className="bg-blue-100 p-5 rounded-full">

                <FileText
                  size={40}
                  className="text-blue-600"
                />

              </div>

            </div>

            <h2 className="text-3xl font-bold text-gray-800">
              No Posts Found
            </h2>

            <p className="text-gray-500 mt-3">
              Create your first blog
              post and start publishing.
            </p>

            <Link
              href="/admin/posts/new"
              className="inline-flex items-center gap-2 mt-7 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-semibold transition"
            >

              <Plus size={18} />

              Create Post

            </Link>

          </div>

        )}

      {/* POSTS TABLE */}
      {!loading &&
        filteredPosts.length > 0 && (

          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">

            {/* HEADER */}
            <div className="flex items-center justify-between px-8 py-6 border-b bg-gray-50">

              <div>

                <h2 className="text-2xl font-bold text-gray-800">
                  Recent Posts
                </h2>

                <p className="text-gray-500 text-sm mt-1">
                  Manage and organize your
                  blog content
                </p>

              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500">

                <CalendarDays size={16} />

                {filteredPosts.length} Posts

              </div>

            </div>

            {/* TABLE HEADER */}
            <div className="grid grid-cols-12 gap-4 px-8 py-4 border-b bg-white text-sm font-semibold text-gray-500">

              <div className="col-span-5">
                Post
              </div>

              <div className="col-span-2">
                Status
              </div>

              <div className="col-span-3">
                URL
              </div>

              <div className="col-span-2 text-right">
                Actions
              </div>

            </div>

            {/* ROWS */}
            {filteredPosts.map(
              (post) => (

                <div
                  key={post.id}
                  className="grid grid-cols-12 gap-4 px-8 py-5 border-b last:border-0 hover:bg-gray-50 transition"
                >

                  {/* TITLE */}
                  <div className="col-span-5">

                    <h3 className="font-semibold text-gray-800 text-lg">
                      {post.title}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1 line-clamp-1">
                      {post.excerpt}
                    </p>

                  </div>

                  {/* STATUS */}
                  <div className="col-span-2 flex items-center">

                    <span
                      className={`px-4 py-1.5 rounded-full text-sm font-semibold ${
                        post.status ===
                        "published"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >

                      {post.status}

                    </span>

                  </div>

                  {/* SLUG */}
                  <div className="col-span-3 flex items-center text-sm text-gray-500">

                    /blog/{post.slug}

                  </div>

                  {/* ACTIONS */}
                  <div className="col-span-2 flex items-center justify-end gap-3">

                    {/* EDIT */}
                    <Link
                      href={`/admin/posts/${post.id}`}
                      className="w-11 h-11 rounded-2xl border flex items-center justify-center hover:bg-blue-50 transition"
                    >

                      <Edit2
                        size={18}
                        className="text-blue-600"
                      />

                    </Link>

                    {/* DELETE */}
                    <button
                      onClick={() =>
                        deletePost(post.id)
                      }
                      className="w-11 h-11 rounded-2xl border flex items-center justify-center hover:bg-red-50 transition"
                    >

                      <Trash2
                        size={18}
                        className="text-red-600"
                      />

                    </button>

                  </div>

                </div>

              )
            )}

          </div>

        )}

    </div>
  );
}