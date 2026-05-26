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
  Search,
  ArrowUpDown,
  Sparkles,
  CalendarDays,
  Eye,
  Clock3,
  TrendingUp,
} from "lucide-react";

export default function AllPostsPage() {

  const [posts, setPosts] = useState<any[]>([]);

  const [search, setSearch] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  // FILTER
  const [statusFilter, setStatusFilter] =
    useState("all");

  // SORT
  const [sortBy, setSortBy] =
    useState("latest");

  // PAGINATION
  const POSTS_PER_PAGE = 5;

  const [currentPage, setCurrentPage] =
    useState(1);

  useEffect(() => {
    fetchPosts();
  }, []);

  useEffect(() => {

    setCurrentPage(1);

  }, [search, statusFilter, sortBy]);

  // =========================================
  // FETCH POSTS
  // =========================================

  async function fetchPosts() {

    try {

      setLoading(true);

      const data = await api(
        "/posts/admin"
      );

      const postsArray = Array.isArray(data)
        ? data
        : data?.items ||
        data?.data ||
        data?.posts ||
        [];

      setPosts(postsArray);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }
  }

  // =========================================
  // DELETE POST
  // =========================================

  async function deletePost(
    id: number
  ) {

    const result = await Swal.fire({
      title: "Delete Post?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
      borderRadius: 20,
    });

    if (!result.isConfirmed)
      return;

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
        icon: "success",
        title: "Deleted!",
        text: "Post deleted successfully.",
        timer: 1800,
        showConfirmButton: false,
      });

    } catch (error) {

      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to delete post.",
      });

    }
  }

  // =========================================
  // FILTER + SORT
  // =========================================

  const filteredPosts = posts
    .filter((post: any) => {

      const matchesSearch =
        post.title
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesStatus =
        statusFilter === "all"
          ? true
          : post.status ===
          statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );
    })
    .sort((a: any, b: any) => {

      if (sortBy === "latest") {
        return b.id - a.id;
      }

      if (sortBy === "oldest") {
        return a.id - b.id;
      }

      if (sortBy === "title-asc") {
        return a.title.localeCompare(
          b.title
        );
      }

      if (sortBy === "title-desc") {
        return b.title.localeCompare(
          a.title
        );
      }

      return 0;
    });

  // =========================================
  // PAGINATION
  // =========================================

  const totalPages = Math.ceil(
    filteredPosts.length /
    POSTS_PER_PAGE
  );

  const startIndex =
    (currentPage - 1) *
    POSTS_PER_PAGE;

  const endIndex =
    startIndex +
    POSTS_PER_PAGE;

  const paginatedPosts =
    filteredPosts.slice(
      startIndex,
      endIndex
    );

  const publishedCount =
    posts.filter(
      (p: any) =>
        p.status === "published"
    ).length;

  const draftCount =
    posts.filter(
      (p: any) =>
        p.status === "draft"
    ).length;

  return (

    <div className="p-8">

      {/* HERO */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-[32px] p-10 mb-8 shadow-xl">

        <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

          {/* LEFT */}
          <div>

            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur px-4 py-2 rounded-full text-white text-sm font-medium mb-5">

              <Sparkles size={16} />

              Content Management

            </div>

            <h1 className="text-5xl font-bold text-white leading-tight">

              Manage
              <br />
              Blog Posts

            </h1>

            <p className="text-blue-100 text-lg mt-5 max-w-2xl">

              Create, edit, organize and manage all your
              blog content from one professional dashboard.

            </p>

          </div>

          {/* RIGHT */}
          <div className="flex flex-col gap-4">

            <Link
              href="/admin/posts/new"
              className="bg-white text-blue-600 hover:bg-blue-50 transition px-7 py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 shadow-lg"
            >

              <Plus size={20} />

              Create New Post

            </Link>

          </div>

        </div>

      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        {/* TOTAL */}
        <div className="bg-white rounded-[28px] border border-gray-200 p-7 shadow-sm hover:shadow-md transition">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500 text-sm font-medium">
                Total Posts
              </p>

              <h2 className="text-5xl font-bold text-gray-800 mt-3">
                {posts.length}
              </h2>

              <p className="text-green-600 text-sm mt-3 flex items-center gap-1">

                <TrendingUp size={15} />

                Active content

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
        <div className="bg-white rounded-[28px] border border-gray-200 p-7 shadow-sm hover:shadow-md transition">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500 text-sm font-medium">
                Published
              </p>

              <h2 className="text-5xl font-bold text-green-600 mt-3">
                {publishedCount}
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
        <div className="bg-white rounded-[28px] border border-gray-200 p-7 shadow-sm hover:shadow-md transition">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500 text-sm font-medium">
                Draft Posts
              </p>

              <h2 className="text-5xl font-bold text-yellow-600 mt-3">
                {draftCount}
              </h2>

              <p className="text-gray-500 text-sm mt-3">
                Pending publish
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

      {/* FILTER SECTION */}
      <div className="bg-white rounded-[28px] border border-gray-200 shadow-sm p-7 mb-8">

        <div className="flex flex-col xl:flex-row gap-5 xl:items-center xl:justify-between">

          {/* LEFT */}
          <div className="flex flex-col md:flex-row gap-4">

            {/* SEARCH */}
            <div className="relative w-full md:w-96">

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

            {/* STATUS */}
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(
                  e.target.value
                )
              }
              className="border border-gray-200 rounded-2xl px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            >

              <option value="all">
                All Status
              </option>

              <option value="published">
                Published
              </option>

              <option value="draft">
                Draft
              </option>

            </select>

            {/* SORT */}
            <div className="relative">

              <ArrowUpDown
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value
                  )
                }
                className="border border-gray-200 rounded-2xl pl-10 pr-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              >

                <option value="latest">
                  Latest First
                </option>

                <option value="oldest">
                  Oldest First
                </option>

                <option value="title-asc">
                  Title A-Z
                </option>

                <option value="title-desc">
                  Title Z-A
                </option>

              </select>

            </div>

          </div>

          {/* RIGHT */}
          <div className="bg-blue-50 text-blue-700 px-5 py-3 rounded-2xl font-semibold">

            {filteredPosts.length}
            {" "}
            Posts Found

          </div>

        </div>

      </div>

      {/* LOADING */}
      {loading && (

        <div className="bg-white rounded-[28px] border p-16 text-center shadow-sm">

          <div className="w-16 h-16 rounded-full bg-blue-100 animate-pulse mx-auto mb-5" />

          <h2 className="text-2xl font-bold text-gray-800">
            Loading Posts...
          </h2>

        </div>

      )}

      {/* EMPTY */}
      {!loading &&
        filteredPosts.length === 0 && (

          <div className="bg-white rounded-[28px] border shadow-sm p-20 text-center">

            <div className="flex justify-center mb-6">

              <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center">

                <FileText
                  size={42}
                  className="text-blue-600"
                />

              </div>

            </div>

            <h2 className="text-4xl font-bold text-gray-800">
              No Posts Found
            </h2>

            <p className="text-gray-500 mt-4 text-lg">
              Create your first blog post and start publishing.
            </p>

            <Link
              href="/admin/posts/new"
              className="inline-flex items-center gap-2 mt-8 bg-blue-600 hover:bg-blue-700 text-white px-7 py-4 rounded-2xl font-semibold transition"
            >

              <Plus size={18} />

              Create Post

            </Link>

          </div>

        )}

      {/* POSTS */}
      <div className="space-y-6">

        {paginatedPosts.map(
          (post: any) => (

            <div
              key={post.id}
              className="group bg-white border border-gray-200 rounded-[28px] p-7 shadow-sm hover:shadow-lg transition-all duration-300"
            >

              <div className="flex flex-col xl:flex-row gap-8">

                {/* IMAGE */}
                <div className="xl:w-[320px] flex-shrink-0">

                  {post.image ? (

                    <img
                      src={`http://127.0.0.1:8000/uploads/${post.image}`}
                      alt={post.title}
                      className="w-full h-[220px] object-cover rounded-3xl border border-gray-200"
                    />

                  ) : (

                    <div className="w-full h-[220px] rounded-3xl border border-dashed border-gray-300 bg-gray-50 flex items-center justify-center text-gray-400">

                      No Image

                    </div>

                  )}

                </div>

                {/* CONTENT */}
                <div className="flex-1 flex flex-col xl:flex-row xl:items-start justify-between gap-8">

                  {/* LEFT */}
                  <div className="flex-1">

                    <div className="flex flex-wrap items-center gap-3 mb-5">

                      <span
                        className={`px-4 py-1.5 rounded-full text-sm font-semibold ${post.status === "published"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                          }`}
                      >

                        {post.status}

                      </span>

                      <div className="flex items-center gap-2 text-sm text-gray-400">

                        <CalendarDays size={15} />

                        Post ID: {post.id}

                      </div>

                    </div>

                    <h2 className="text-3xl font-bold text-gray-800 group-hover:text-blue-600 transition">

                      {post.title}

                    </h2>

                    <p className="text-gray-500 mt-4 text-lg leading-7 line-clamp-2">

                      {post.excerpt}

                    </p>

                    {/* TAGS */}
                    {post.tags?.length > 0 && (

                      <div className="flex flex-wrap gap-2 mt-5">

                        {post.tags.map((tag: any) => (

                          <span
                            key={tag.id}
                            className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold"
                          >

                            #{tag.name}

                          </span>

                        ))}

                      </div>

                    )}

                    {/* SLUG */}
                    <div className="mt-6 flex items-center gap-2 text-sm text-gray-400 bg-gray-50 border border-gray-100 px-4 py-3 rounded-2xl w-fit">

                      <FileText size={15} />

                      /blog/{post.slug}

                    </div>

                  </div>

                  {/* ACTIONS */}
                  <div className="flex items-center gap-4">

                    {/* EDIT */}
                    <Link
                      href={`/admin/posts/${post.id}`}
                      className="w-14 h-14 rounded-2xl border border-blue-100 hover:bg-blue-50 flex items-center justify-center transition"
                    >

                      <Edit2
                        size={20}
                        className="text-blue-600"
                      />

                    </Link>

                    {/* DELETE */}
                    <button
                      onClick={() => deletePost(post.id)}
                      className="w-14 h-14 rounded-2xl border border-red-100 hover:bg-red-50 flex items-center justify-center transition"
                    >

                      <Trash2
                        size={20}
                        className="text-red-500"
                      />

                    </button>

                  </div>

                </div>

              </div>

            </div>

          ))}

      </div>

      {/* PAGINATION */}
      {!loading &&
        totalPages > 1 && (

          <div className="flex justify-center items-center gap-3 mt-12 flex-wrap">

            {/* PREV */}
            <button
              onClick={() =>
                setCurrentPage(
                  (prev) => prev - 1
                )
              }
              disabled={currentPage === 1}
              className="px-5 py-3 rounded-2xl border bg-white hover:bg-gray-50 disabled:opacity-50 font-medium"
            >
              Previous
            </button>

            {/* PAGES */}
            {Array.from({
              length: totalPages,
            }).map((_, index) => {

              const page =
                index + 1;

              return (

                <button
                  key={page}
                  onClick={() =>
                    setCurrentPage(
                      page
                    )
                  }
                  className={`w-12 h-12 rounded-2xl font-semibold transition ${currentPage === page
                    ? "bg-blue-600 text-white"
                    : "bg-white border hover:bg-gray-100"
                    }`}
                >

                  {page}

                </button>

              );
            })}

            {/* NEXT */}
            <button
              onClick={() =>
                setCurrentPage(
                  (prev) => prev + 1
                )
              }
              disabled={
                currentPage ===
                totalPages
              }
              className="px-5 py-3 rounded-2xl border bg-white hover:bg-gray-50 disabled:opacity-50 font-medium"
            >
              Next
            </button>

          </div>

        )}

    </div>
  );
}