"use client";

import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import { api } from "@/lib/api";

import MDEditor from "@uiw/react-md-editor";

// import {
//   ArrowLeft,
//   Save,
//   FileText,
//   Tag,
//   Folder,
//   Eye,
// } from "lucide-react";
import {
  ArrowLeft,
  Save,
  FileText,
  Tag,
  Folder,
  Eye,
  Upload,
  X,
  Image as ImageIcon,
} from "lucide-react";

export default function EditPost() {

  const params = useParams();

  const id = params.id;

  const [title, setTitle] =
    useState("");

  const [excerpt, setExcerpt] =
    useState("");

  const [body, setBody] =
    useState("");

  const [categoryId, setCategoryId] =
    useState<string>("");

  const [categories, setCategories] =
    useState<any[]>([]);

  const [status, setStatus] =
    useState("draft");

  const [loading, setLoading] =
    useState(false);

  const [fetching, setFetching] =
    useState(true);

  const [tags, setTags] =
    useState<any[]>([]);

  const [selectedTags, setSelectedTags] =
    useState<number[]>([]);



  const [image, setImage] =
    useState<File | null>(null);

  const [preview, setPreview] =
    useState("");

  // =========================================
  // LOAD DATA
  // =========================================

  useEffect(() => {

    if (!id) return;

    loadData();

  }, [id]);

  async function loadData() {

    try {

      setFetching(true);

      await Promise.all([
        fetchCategories(),
        fetchTags(),
      ]);

      await fetchPost();

    } catch (error) {

      console.error(error);

    } finally {

      setFetching(false);

    }
  }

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

  async function fetchPost() {

    try {

      const data = await api(
        `/posts/admin/${id}`
      );

      setTitle(data.title || "");

      setExcerpt(
        data.excerpt || ""
      );

      setBody(data.body || "");

      

      setStatus(
        data.status || "draft"
      );

      if (data.category_id) {

        setCategoryId(
          String(data.category_id)
        );
      }

      // TAGS
      const tagIds =
        Array.isArray(data?.tags)
          ? data.tags.map(
              (t: any) =>
                Number(t.id)
            )
          : [];

      setSelectedTags(tagIds);

      if (data.image) {

        setPreview(
          `http://127.0.0.1:8000/uploads/${data.image}`
        );

      }

    } catch (error) {

      console.error(error);

      toast.error(
        "Failed to load post"
      );

    }
  }


  function handleImageChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {

    const file = e.target.files?.[0];

    if (!file) return;

    // VALIDATE IMAGE
    if (!file.type.startsWith("image/")) {

      toast.error(
        "Please select valid image"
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
  

  function removeImage() {

    setImage(null);

    setPreview("");

  }
  // =========================================
  // UPDATE POST
  // =========================================

  // async function updatePost() {

  //   try {

  //     setLoading(true);

  //     await api(`/posts/${id}`, {

  //       method: "PUT",

  //       body: JSON.stringify({

  //         title,

  //         excerpt,

  //         body,

  //         status,

  //         category_id: categoryId
  //           ? Number(categoryId)
  //           : null,

  //         tag_ids: selectedTags,

  //       }),

  //     });

  //     toast.success(
  //       "Post updated successfully"
  //     );

  //     setTimeout(() => {

  //       window.location.href =
  //         "/admin/posts";

  //     }, 1200);

  //   } catch (error) {

  //     console.error(error);

  //     toast.error(
  //       "Failed to update post"
  //     );

  //   } finally {

  //     setLoading(false);

  //   }
  // }

  async function updatePost() {

    try {

      setLoading(true);

      const formData = new FormData();

      formData.append(
        "title",
        title
      );

      formData.append(
        "excerpt",
        excerpt
      );

      formData.append(
        "body",
        body
      );

      formData.append(
        "status",
        status
      );

      formData.append(
        "category_id",
        categoryId
      );

      // TAG IDS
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
        `http://127.0.0.1:8000/posts/${id}`,
        {

          method: "PUT",

          headers: {
            Authorization: `Bearer ${token}`,
          },

          body: formData,

        }
      );

      if (!res.ok) {

        throw new Error(
          "Failed to update post"
        );

      }

      toast.success(
        "Post updated successfully"
      );

      setTimeout(() => {

        window.location.href =
          "/admin/posts";

      }, 1200);

    } catch (error) {

      console.error(error);

      toast.error(
        "Failed to update post"
      );

    } finally {

      setLoading(false);

    }
  }

  // =========================================
  // LOADING
  // =========================================

  if (fetching) {

    return (

      <div className="flex items-center justify-center min-h-[70vh]">

        <div className="bg-white rounded-3xl border shadow-sm px-10 py-8 text-center">

          <div className="w-14 h-14 rounded-full border-4 border-blue-200 border-t-blue-600 animate-spin mx-auto mb-5" />

          <h2 className="text-xl font-bold text-gray-800">
            Loading Post...
          </h2>

          <p className="text-gray-500 mt-2">
            Please wait while we fetch post data
          </p>

        </div>

      </div>
    );
  }

  return (

    <div className="space-y-8">

      {/* HERO */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 text-white shadow-lg">

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

          {/* LEFT */}
          <div>

            <div className="flex items-center gap-2 mb-3">

              <FileText size={20} />

              <span className="text-sm text-blue-100 font-medium">
                Edit Blog Post
              </span>

            </div>

            <h1 className="text-4xl font-bold mb-3">
              Update Your Post ✨
            </h1>

            <p className="text-blue-100 text-lg max-w-2xl">
              Edit your article content,
              manage categories & tags,
              and publish updates instantly.
            </p>

          </div>

          {/* RIGHT */}
          <a
            href="/admin/posts"
            className="bg-white text-blue-600 hover:bg-blue-50 transition px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 shadow"
          >

            <ArrowLeft size={18} />

            Back to Posts

          </a>

        </div>

      </div>

      {/* FORM */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">

        {/* HEADER */}
        <div className="px-8 py-6 border-b bg-gray-50">

          <h2 className="text-2xl font-bold text-gray-800">
            Edit Post Details
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Update title, content, category and tags
          </p>

        </div>

        {/* BODY */}
        <div className="p-8 space-y-8">

          {/* TITLE */}
          <div>

            <label className="block mb-2 text-sm font-semibold text-gray-700">
              Post Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              placeholder="Enter post title"
              className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          {/* EXCERPT */}
          <div>

            <label className="block mb-2 text-sm font-semibold text-gray-700">
              Excerpt
            </label>

            <textarea
              rows={4}
              value={excerpt}
              onChange={(e) =>
                setExcerpt(e.target.value)
              }
              placeholder="Short post description..."
              className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />

          </div>

          {/* CATEGORY + STATUS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* CATEGORY */}
            <div>

              <label className="mb-2 text-sm font-semibold text-gray-700 flex items-center gap-2">

                <Folder size={16} />

                Category

              </label>

              <select
                value={categoryId}
                onChange={(e) =>
                  setCategoryId(
                    e.target.value
                  )
                }
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500"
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
            <div>

              <label className="mb-2 text-sm font-semibold text-gray-700 flex items-center gap-2">

                <Eye size={16} />

                Status

              </label>

              <select
                value={status}
                onChange={(e) =>
                  setStatus(
                    e.target.value
                  )
                }
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500"
              >

                <option value="draft">
                  Draft
                </option>

                <option value="published">
                  Published
                </option>

              </select>

            </div>

          </div>

          {/* TAGS */}
          <div>

            <label className="mb-4 text-sm font-semibold text-gray-700 flex items-center gap-2">

              <Tag size={16} />

              Tags

            </label>

            <div className="flex flex-wrap gap-3">

              {tags.map((tag) => {

                const isSelected =
                  selectedTags.includes(
                    Number(tag.id)
                  );

                return (

                  <button
                    key={tag.id}
                    type="button"
                    onClick={() => {

                      setSelectedTags(
                        (prev) =>

                          prev.includes(
                            Number(tag.id)
                          )

                            ? prev.filter(
                                (id) =>
                                  id !==
                                  Number(tag.id)
                              )

                            : [
                                ...prev,
                                Number(tag.id),
                              ]
                      );
                    }}
                    className={`px-5 py-2.5 rounded-full border text-sm font-medium transition ${
                      isSelected
                        ? "bg-blue-600 text-white border-blue-600 shadow"
                        : "bg-white text-gray-700 hover:bg-gray-100"
                    }`}
                  >

                    {tag.name}

                  </button>

                );
              })}

            </div>

          </div>

          {/* FEATURED IMAGE */}
<div>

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

          {/* MARKDOWN */}
          <div>

            <label className="block mb-3 text-sm font-semibold text-gray-700">
              Post Content
            </label>

            <div
              data-color-mode="light"
              className="overflow-hidden rounded-2xl border"
            >

              <MDEditor
                value={body}
                onChange={(value) =>
                  setBody(value || "")
                }
                height={500}
              />

            </div>

          </div>

          {/* LIVE PREVIEW */}
          <div>

            <h2 className="text-2xl font-bold text-gray-800 mb-5">
              Live Preview
            </h2>

            <div className="border rounded-3xl p-8 bg-gray-50">

  {/* IMAGE PREVIEW */}
  {preview && (

    <img
      src={preview}
      alt="Post Preview"
      className="w-full h-[350px] object-cover rounded-3xl mb-8"
    />

  )}

  <h1 className="text-4xl font-bold text-gray-900 mb-4">

                {title || "Post Title"}

              </h1>

              <p className="text-lg text-gray-500 mb-8">

                {excerpt ||
                  "Post excerpt preview"}

              </p>

              <div className="prose max-w-none">

                <MDEditor.Markdown
                  source={body}
                />

              </div>

            </div>

          </div>

          {/* BUTTON */}
          <button
            onClick={updatePost}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 transition disabled:opacity-50"
          >

            <Save size={18} />

            {loading
              ? "Updating Post..."
              : "Update Post"}

          </button>

        </div>

      </div>

    </div>
  );
}