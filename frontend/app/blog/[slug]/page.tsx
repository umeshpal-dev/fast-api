import Link from "next/link";
import { User, CalendarDays, Tag } from "lucide-react";
import ReactMarkdown from "react-markdown";

async function getPost(slug: string) {
  const res = await fetch(
    `http://127.0.0.1:8000/posts/${slug}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Post not found");
  }

  return res.json();
}

export default async function SinglePostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {

  const { slug } = await params;

  const post = await getPost(slug);

  return (

    <div className="min-h-screen bg-[#f8fafc]">

      {/* HERO */}
      <section className="border-b bg-white">

        <div className="max-w-5xl mx-auto px-6 py-16">

          {/* CATEGORY */}
          {post.category?.name && (
            <div className="mb-5">

              <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">

                <Tag size={15} />

                {post.category.name}

              </span>

            </div>
          )}

          {/* TITLE */}
          <h1 className="text-5xl md:text-6xl font-black leading-tight text-gray-900 max-w-4xl">
            {post.title}
          </h1>

          {/* EXCERPT */}
          <p className="text-xl text-gray-600 mt-8 leading-relaxed max-w-3xl">
            {post.excerpt}
          </p>

          {/* META */}
          <div className="flex flex-wrap items-center gap-6 mt-10">

            {/* AUTHOR */}
            <div className="flex items-center gap-3">

              <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg">
                <User size={20} />
              </div>

              <div>

                <p className="font-semibold text-gray-800">
                  {post.author || "Admin"}
                </p>

                <p className="text-sm text-gray-500">
                  Content Writer
                </p>

              </div>

            </div>

            {/* DATE */}
            <div className="flex items-center gap-2 text-gray-500">

              <CalendarDays size={18} />

              <span>
                {new Date(
                  post.created_at
                ).toLocaleDateString()}
              </span>

            </div>

            {/* STATUS */}
            <span
              className={`px-4 py-2 rounded-full text-sm font-medium ${post.status === "published"
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
                }`}
            >
              {post.status}
            </span>

          </div>

        </div>

      </section>

      {/* CONTENT */}
      <section className="max-w-5xl mx-auto px-6 py-14">

        <div className="grid lg:grid-cols-[1fr_280px] gap-10">

          {/* ARTICLE */}
          <article className="bg-white rounded-[32px] border shadow-sm overflow-hidden">

            {/* FEATURE IMAGE PLACEHOLDER */}
            {/* <div className="h-72 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600" /> */}
            {/* FEATURE IMAGE */}
            {post.image ? (

              <img
                src={`http://127.0.0.1:8000/uploads/${post.image}`}
                alt={post.title}
                className="w-full h-[420px] object-cover"
              />

            ) : (

              <div className="h-72 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600" />

            )}            <div className="p-8 md:p-12">

              <div className="prose prose-lg max-w-none prose-headings:font-black prose-headings:text-gray-900 prose-p:text-gray-700 prose-p:leading-8 prose-a:text-blue-600">

                <ReactMarkdown>
                  {post.body}
                </ReactMarkdown>

              </div>

              {/* TAGS */}
              {post.tags &&
                post.tags.length > 0 && (

                  <div className="mt-14 pt-8 border-t">

                    <h3 className="text-lg font-bold text-gray-800 mb-5">
                      Related Tags
                    </h3>

                    <div className="flex flex-wrap gap-3">

                      {post.tags.map(
                        (tag: any) => (

                          <span
                            key={tag.id}
                            className="px-5 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-full text-sm font-medium transition cursor-pointer"
                          >

                            #{tag.name}

                          </span>

                        ))}

                    </div>

                  </div>

                )}

            </div>

          </article>

          {/* SIDEBAR */}
          <aside className="space-y-6">

            {/* AUTHOR CARD */}
            <div className="bg-white rounded-3xl border shadow-sm p-8 sticky top-10">

              <div className="flex flex-col items-center text-center">

                <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-xl">

                  <User size={40} />

                </div>

                <h3 className="mt-5 text-2xl font-bold text-gray-900">
                  {post.author || "Admin"}
                </h3>

                <p className="text-gray-500 mt-2">
                  Professional content creator and publisher.
                </p>

              </div>

              {/* STATS */}
              <div className="grid grid-cols-2 gap-4 mt-8">

                <div className="bg-gray-50 rounded-2xl p-4 text-center">

                  <p className="text-sm text-gray-500">
                    Status
                  </p>

                  <h4 className="font-bold text-lg capitalize">
                    {post.status}
                  </h4>

                </div>

                <div className="bg-gray-50 rounded-2xl p-4 text-center">

                  <p className="text-sm text-gray-500">
                    Tags
                  </p>

                  <h4 className="font-bold text-lg">
                    {post.tags?.length || 0}
                  </h4>

                </div>

              </div>

              {/* BACK */}
              <Link
                href="/"
                className="mt-8 w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-4 rounded-2xl font-semibold transition"
              >

                ← Back to Blog

              </Link>

            </div>

          </aside>

        </div>

      </section>

    </div>
  );
}