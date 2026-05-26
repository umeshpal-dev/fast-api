"use client";

import toast from "react-hot-toast";

import { useEffect, useState } from "react";

import { api } from "@/lib/api";

import MDEditor from "@uiw/react-md-editor";

import { useForm } from "react-hook-form";

import { z } from "zod";

import { zodResolver } from "@hookform/resolvers/zod";

import {
  Upload,
  X,
  Image as ImageIcon,
} from "lucide-react";

// =======================================
// VALIDATION SCHEMA
// =======================================

const postSchema = z.object({

  title: z
    .string()
    .min(5, "Title must be at least 5 characters"),

  excerpt: z
    .string()
    .min(20, "Excerpt must be at least 20 characters"),

  categoryId: z
    .string()
    .min(1, "Please select a category"),

  status: z.string(),

  body: z
    .string()
    .min(50, "Content must be at least 50 characters"),

});

type PostFormData = z.infer<typeof postSchema>;

export default function CreatePost() {

  const [categories, setCategories] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(false);

  const [tags, setTags] =
    useState<any[]>([]);

  const [selectedTags, setSelectedTags] =
    useState<number[]>([]);

  // =======================================
  // IMAGE STATES
  // =======================================

  const [image, setImage] =
    useState<File | null>(null);

  const [preview, setPreview] =
    useState("");

  // =======================================
  // REACT HOOK FORM
  // =======================================

  const {

    register,

    handleSubmit,

    watch,

    setValue,

    reset,

    formState: { errors },

  } = useForm<PostFormData>({

    resolver: zodResolver(postSchema),

    defaultValues: {

      title: "",
      excerpt: "",
      categoryId: "",
      status: "draft",
      body: "",

    },

  });

  // =======================================
  // FETCH CATEGORIES
  // =======================================

  useEffect(() => {

    fetchCategories();
    fetchTags();

  }, []);

  async function fetchCategories() {

    try {

      const res = await api("/categories/");

      setCategories(
        Array.isArray(res) ? res : []
      );

    } catch (error) {

      console.error(error);

      toast.error(
        "Failed to load categories"
      );

    }
  }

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

  // =======================================
  // IMAGE CHANGE
  // =======================================

  function handleImageChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {

    const file = e.target.files?.[0];

    if (!file) return;

    // IMAGE VALIDATION
    if (!file.type.startsWith("image/")) {

      toast.error(
        "Please select a valid image"
      );

      return;
    }

    // MAX 5MB
    if (file.size > 5 * 1024 * 1024) {

      toast.error(
        "Image size must be less than 5MB"
      );

      return;
    }

    setImage(file);

    setPreview(
      URL.createObjectURL(file)
    );
  }

  // =======================================
  // REMOVE IMAGE
  // =======================================

  function removeImage() {

    setImage(null);

    setPreview("");

  }

  // =======================================
  // SUBMIT
  // =======================================

  async function submit(
    data: PostFormData
  ) {

    try {

      setLoading(true);

      // FORM DATA
      const formData = new FormData();

      formData.append(
        "title",
        data.title
      );

      formData.append(
        "excerpt",
        data.excerpt
      );

      formData.append(
        "body",
        data.body
      );

      formData.append(
        "status",
        data.status
      );

      formData.append(
        "category_id",
        data.categoryId
      );

      // TAG IDS
      // selectedTags.forEach((tagId) => {

      //   formData.append(
      //     "tag_ids",
      //     String(tagId)
      //   );

      // });

      formData.append(
        "tag_ids",
        JSON.stringify(selectedTags)
      );

      // IMAGE
      if (image) {

        formData.append(
          "image",
          image
        );

      }

      // TOKEN
      const token = document.cookie
        .split("; ")
        .find((row) =>
          row.startsWith("token=")
        )
        ?.split("=")[1];

      const res = await fetch(
        "http://127.0.0.1:8000/posts/",
        {

          method: "POST",

          headers: {
            Authorization: `Bearer ${token}`,
          },

          body: formData,

        }
      );

      if (!res.ok) {

        throw new Error(
          "Failed to create post"
        );

      }

      toast.success(
        "Post created successfully"
      );

      reset();

      setSelectedTags([]);

      setImage(null);

      setPreview("");

      setTimeout(() => {

        window.location.href =
          "/admin/dashboard";

      }, 1200);

    } catch (error) {

      console.error(error);

      toast.error(
        "Failed to create post"
      );

    } finally {

      setLoading(false);

    }
  }

return (

  <div className="space-y-8">

    {/* HERO SECTION */}
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 text-white shadow-lg">

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

        {/* LEFT */}
        <div>

          <p className="text-blue-100 text-sm font-medium mb-3">
            AI CMS • Content Management
          </p>

          <h1 className="text-4xl font-bold mb-3">
            Create New Post ✨
          </h1>

          <p className="text-blue-100 text-lg max-w-2xl">
            Write engaging content, organize with categories & tags,
            and publish directly to your blog.
          </p>

        </div>

        {/* RIGHT */}
        <a
          href="/admin/posts"
          className="bg-white text-blue-600 hover:bg-blue-50 transition px-6 py-3 rounded-2xl font-semibold shadow"
        >
          Back to Posts
        </a>

      </div>

    </div>

    {/* MAIN GRID */}
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

      {/* LEFT CONTENT */}
      <div className="xl:col-span-2 space-y-8">

        {/* TITLE */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8">

          <label className="block mb-3 text-sm font-semibold text-gray-700">
            Post Title
          </label>

          <input
            type="text"
            placeholder="Enter amazing post title..."
            {...register("title")}
            className={`w-full border rounded-2xl px-5 py-4 text-lg outline-none transition focus:ring-2 ${
              errors.title
                ? "border-red-500 focus:ring-red-500"
                : "focus:ring-blue-500"
            }`}
          />

          <div className="flex items-center justify-between mt-2">

            {errors.title ? (

              <p className="text-red-500 text-sm">
                {errors.title.message}
              </p>

            ) : (

              <p className="text-gray-400 text-sm">
                SEO friendly titles perform better
              </p>

            )}

            <p className="text-gray-400 text-sm">
              {watch("title")?.length || 0} chars
            </p>

          </div>

        </div>

        {/* EXCERPT */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8">

          <label className="block mb-3 text-sm font-semibold text-gray-700">
            Excerpt
          </label>

          <textarea
            rows={4}
            placeholder="Write a short summary..."
            {...register("excerpt")}
            className={`w-full border rounded-2xl px-5 py-4 outline-none transition resize-none focus:ring-2 ${
              errors.excerpt
                ? "border-red-500 focus:ring-red-500"
                : "focus:ring-blue-500"
            }`}
          />

          <div className="flex items-center justify-between mt-2">

            {errors.excerpt ? (

              <p className="text-red-500 text-sm">
                {errors.excerpt.message}
              </p>

            ) : (

              <p className="text-gray-400 text-sm">
                This appears in blog cards & SEO
              </p>

            )}

            <p className="text-gray-400 text-sm">
              {watch("excerpt")?.length || 0} chars
            </p>

          </div>

        </div>

        {/* FEATURED IMAGE */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8">

          <div className="flex items-center gap-3 mb-5">

            <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center">

              <ImageIcon size={22} />

            </div>

            <div>

              <h2 className="text-2xl font-bold text-gray-800">
                Featured Image
              </h2>

              <p className="text-gray-500 text-sm">
                Upload your blog cover image
              </p>

            </div>

          </div>

          {!preview ? (

            <label className="border-2 border-dashed border-gray-300 rounded-3xl p-10 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition">

              <Upload
                size={45}
                className="text-blue-600 mb-4"
              />

              <h3 className="text-lg font-semibold text-gray-800">
                Click to Upload Image
              </h3>

              <p className="text-gray-500 text-sm mt-2">
                PNG, JPG, WEBP up to 5MB
              </p>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />

            </label>

          ) : (

            <div className="relative">

              <img
                src={preview}
                alt="Preview"
                className="w-full h-[350px] object-cover rounded-3xl border"
              />

              <button
                type="button"
                onClick={removeImage}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center shadow-lg hover:bg-red-600 transition"
              >

                <X size={18} />

              </button>

            </div>

          )}

        </div>

        {/* EDITOR */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">

          <div className="px-8 py-5 border-b bg-gray-50">

            <h2 className="text-2xl font-bold text-gray-800">
              Content Editor
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Write your blog content using markdown
            </p>

          </div>

          <div
            data-color-mode="light"
            className="p-6"
          >

            <MDEditor
              value={watch("body")}
              onChange={(value) =>
                setValue(
                  "body",
                  value || ""
                )
              }
              height={550}
            />

          </div>

          {errors.body && (

            <p className="text-red-500 text-sm px-6 pb-6">
              {errors.body.message}
            </p>

          )}

        </div>

        {/* LIVE PREVIEW */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">

          <div className="px-8 py-5 border-b bg-gray-50">

            <h2 className="text-2xl font-bold text-gray-800">
              Live Preview
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              See how your post will look
            </p>

          </div>

          <div className="p-8">

            {/* IMAGE PREVIEW */}
            {preview && (

              <img
                src={preview}
                alt="Post Preview"
                className="w-full h-[350px] object-cover rounded-3xl mb-8"
              />

            )}

            <div className="prose prose-lg max-w-none">

              <h1>
                {watch("title") || "Post Title"}
              </h1>

              <p className="text-gray-500">
                {watch("excerpt") || "Post excerpt preview"}
              </p>

              <MDEditor.Markdown
                source={watch("body")}
              />

            </div>

          </div>

        </div>

      </div>

      {/* RIGHT SIDEBAR */}
      <div>

        <div className="sticky top-24 space-y-8">

          {/* PUBLISH CARD */}
          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8">

            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Publish
            </h2>

            {/* CATEGORY */}
            <div className="mb-6">

              <label className="block mb-2 text-sm font-semibold text-gray-700">
                Category
              </label>

              <select
                {...register("categoryId")}
                className={`w-full border rounded-2xl px-4 py-3 outline-none focus:ring-2 ${
                  errors.categoryId
                    ? "border-red-500 focus:ring-red-500"
                    : "focus:ring-blue-500"
                }`}
              >

                <option value="">
                  Select Category
                </option>

                {categories.map((cat) => (

                  <option
                    key={cat.id}
                    value={cat.id}
                  >
                    {cat.name}
                  </option>

                ))}

              </select>

            </div>

            {/* STATUS */}
            <div className="mb-6">

              <label className="block mb-2 text-sm font-semibold text-gray-700">
                Status
              </label>

              <select
                {...register("status")}
                className="w-full border rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              >

                <option value="draft">
                  Draft
                </option>

                <option value="published">
                  Published
                </option>

              </select>

            </div>

            {/* TAGS */}
            <div className="mb-8">

              <label className="block mb-3 text-sm font-semibold text-gray-700">
                Tags
              </label>

              <div className="flex flex-wrap gap-3">

                {tags.map((tag) => {

                  const isSelected =
                    selectedTags.includes(tag.id);

                  return (

                    <button
                      type="button"
                      key={tag.id}
                      onClick={() => {

                        if (isSelected) {

                          setSelectedTags(
                            selectedTags.filter(
                              (id) => id !== tag.id
                            )
                          );

                        } else {

                          setSelectedTags([
                            ...selectedTags,
                            tag.id,
                          ]);

                        }
                      }}
                      className={`px-4 py-2 rounded-full border text-sm font-medium transition ${
                        isSelected
                          ? "bg-blue-600 text-white border-blue-600 shadow"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >

                      #{tag.name}

                    </button>

                  );
                })}

              </div>

            </div>

            {/* SUBMIT */}
            <button
              onClick={handleSubmit(submit)}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-semibold transition disabled:opacity-50"
            >

              {loading
                ? "Publishing..."
                : "Publish Post"}

            </button>

          </div>

        </div>

      </div>

    </div>

  </div>

);
}