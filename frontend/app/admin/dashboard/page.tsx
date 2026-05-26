"use client";

import Link from "next/link";

import { useEffect, useState } from "react";

import { api } from "@/lib/api";

import {
  FileText,
  Eye,
  Clock3,
  TrendingUp,
  Plus,
  Folder,
  Tag,
  BarChart3,
  ArrowUpRight,
} from "lucide-react";

export default function Dashboard() {

  const [posts, setPosts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [tags, setTags] = useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  async function fetchDashboardData() {

    try {

      setLoading(true);

      const postRes =
        await api("/posts/admin");

      const categoryRes =
        await api("/categories/");

      const tagRes =
        await api("/tags/");

      setPosts(
        Array.isArray(postRes)
          ? postRes
          : postRes?.items || []
      );

      setCategories(
        Array.isArray(categoryRes)
          ? categoryRes
          : []
      );

      setTags(
        Array.isArray(tagRes)
          ? tagRes
          : []
      );

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }
  }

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

    <div className="space-y-8">

      {/* HERO */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-10 text-white shadow-lg">

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

          <div>

            <div className="flex items-center gap-2 mb-3">

              <TrendingUp size={18} />

              <span className="text-blue-100 text-sm">
                AI CMS Dashboard
              </span>

            </div>

            <h1 className="text-5xl font-bold mb-4">
              Welcome Back 👋
            </h1>

            <p className="text-blue-100 text-lg max-w-2xl leading-relaxed">
              Manage your blog content,
              categories, tags, and publishing
              workflow from one powerful
              dashboard.
            </p>

          </div>

          <div className="flex flex-wrap gap-4">

            <Link
              href="/admin/posts/new"
              className="bg-white text-blue-600 hover:bg-blue-50 transition px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 shadow"
            >

              <Plus size={18} />

              New Post

            </Link>

            <Link
              href="/admin/categories"
              className="bg-white/10 backdrop-blur hover:bg-white/20 transition px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 border border-white/20"
            >

              <Folder size={18} />

              Categories

            </Link>

          </div>

        </div>

      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {/* TOTAL POSTS */}
        <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500 text-sm font-medium">
                Total Posts
              </p>

              <h2 className="text-5xl font-bold text-gray-800 mt-3">
                {posts.length}
              </h2>

              <p className="text-green-600 text-sm mt-3 flex items-center gap-1">

                <ArrowUpRight size={14} />

                Growing content

              </p>

            </div>

            <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center">

              <FileText
                className="text-blue-600"
                size={30}
              />

            </div>

          </div>

        </div>

        {/* PUBLISHED */}
        <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500 text-sm font-medium">
                Published
              </p>

              <h2 className="text-5xl font-bold text-green-600 mt-3">
                {publishedPosts.length}
              </h2>

              <p className="text-gray-500 text-sm mt-3">
                Live posts
              </p>

            </div>

            <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center">

              <Eye
                className="text-green-600"
                size={30}
              />

            </div>

          </div>

        </div>

        {/* DRAFTS */}
        <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500 text-sm font-medium">
                Drafts
              </p>

              <h2 className="text-5xl font-bold text-yellow-600 mt-3">
                {draftPosts.length}
              </h2>

              <p className="text-gray-500 text-sm mt-3">
                Pending posts
              </p>

            </div>

            <div className="w-16 h-16 rounded-2xl bg-yellow-100 flex items-center justify-center">

              <Clock3
                className="text-yellow-600"
                size={30}
              />

            </div>

          </div>

        </div>

        {/* TAGS */}
        <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500 text-sm font-medium">
                Total Tags
              </p>

              <h2 className="text-5xl font-bold text-purple-600 mt-3">
                {tags.length}
              </h2>

              <p className="text-gray-500 text-sm mt-3">
                Organized content
              </p>

            </div>

            <div className="w-16 h-16 rounded-2xl bg-purple-100 flex items-center justify-center">

              <Tag
                className="text-purple-600"
                size={30}
              />

            </div>

          </div>

        </div>

      </div>

      {/* QUICK ACTIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* POSTS */}
        <Link
          href="/admin/posts"
          className="bg-white border border-gray-200 rounded-3xl p-7 shadow-sm hover:shadow-md transition hover:-translate-y-1"
        >

          <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-5">

            <FileText
              className="text-blue-600"
              size={28}
            />

          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Manage Posts
          </h2>

          <p className="text-gray-500 leading-relaxed">
            Create, edit, and organize your
            blog posts professionally.
          </p>

        </Link>

        {/* CATEGORIES */}
        <Link
          href="/admin/categories"
          className="bg-white border border-gray-200 rounded-3xl p-7 shadow-sm hover:shadow-md transition hover:-translate-y-1"
        >

          <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center mb-5">

            <Folder
              className="text-green-600"
              size={28}
            />

          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Categories
          </h2>

          <p className="text-gray-500 leading-relaxed">
            Organize your content into
            structured blog categories.
          </p>

        </Link>

        {/* TAGS */}
        <Link
          href="/admin/tags"
          className="bg-white border border-gray-200 rounded-3xl p-7 shadow-sm hover:shadow-md transition hover:-translate-y-1"
        >

          <div className="w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center mb-5">

            <Tag
              className="text-purple-600"
              size={28}
            />

          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Tags
          </h2>

          <p className="text-gray-500 leading-relaxed">
            Improve filtering and discoverability
            with post tags.
          </p>

        </Link>

      </div>

      {/* ANALYTICS */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8">

        <div className="flex items-center justify-between mb-8">

          <div>

            <h2 className="text-3xl font-bold text-gray-800">
              Content Analytics
            </h2>

            <p className="text-gray-500 mt-1">
              Overview of your CMS activity
            </p>

          </div>

          <div className="w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center">

            <BarChart3
              className="text-indigo-600"
              size={28}
            />

          </div>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="rounded-2xl bg-gray-50 p-6">

            <p className="text-sm text-gray-500 mb-2">
              Publishing Rate
            </p>

            <h3 className="text-4xl font-bold text-gray-800">
              {posts.length > 0
                ? Math.round(
                    (publishedPosts.length /
                      posts.length) *
                      100
                  )
                : 0}
              %
            </h3>

          </div>

          <div className="rounded-2xl bg-gray-50 p-6">

            <p className="text-sm text-gray-500 mb-2">
              Categories
            </p>

            <h3 className="text-4xl font-bold text-gray-800">
              {categories.length}
            </h3>

          </div>

          <div className="rounded-2xl bg-gray-50 p-6">

            <p className="text-sm text-gray-500 mb-2">
              Total Tags
            </p>

            <h3 className="text-4xl font-bold text-gray-800">
              {tags.length}
            </h3>

          </div>

        </div>

      </div>

    </div>
  );
}