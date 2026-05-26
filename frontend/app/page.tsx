import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  TrendingUp,
  Clock3,
} from "lucide-react";

async function getPosts(page: number = 1) {
  const res = await fetch(
    `http://127.0.0.1:8000/posts?page=${page}&limit=6`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  return res.json();
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;

  const page = Number(params?.page || 1);

  const data = await getPosts(page);

  const posts = data.items || [];

  const totalPages = data.total_pages || 1;

  const totalPosts = data.total || 0;

  const featuredPost = posts[0];

  return (
    <div className="min-h-screen bg-[#f8fafc]">

      {/* HERO */}
      <section className="border-b bg-white">

        <div className="max-w-7xl mx-auto px-6 py-20">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* LEFT */}
            <div>

              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">

                <Sparkles size={16} />

                AI Powered Blog Platform

              </div>

              <h1 className="text-5xl lg:text-7xl font-black leading-tight text-gray-900">

                Read Modern
                <span className="text-blue-600">
                  {" "}Tech Stories
                </span>

              </h1>

              <p className="text-xl text-gray-600 mt-8 leading-relaxed max-w-2xl">

                Discover tutorials, development guides,
                AI content, startup ideas, and modern
                web experiences written for developers.

              </p>

              <div className="flex items-center gap-4 mt-10">

                <Link
                  href="#latest-posts"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-semibold flex items-center gap-2 transition"
                >
                  Explore Articles
                  <ArrowRight size={18} />
                </Link>

                <div className="flex items-center gap-3 text-gray-500">

                  <TrendingUp size={18} />

                  {totalPosts} Published Articles

                </div>

              </div>

            </div>

            {/* RIGHT */}
            <div className="relative">

              <div className="absolute -top-6 -left-6 w-40 h-40 bg-blue-200 rounded-full blur-3xl opacity-40" />

              <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-indigo-200 rounded-full blur-3xl opacity-40" />

              <div className="relative bg-white rounded-[32px] border shadow-xl p-8">

                <div className="flex items-center justify-between mb-8">

                  <div>

                    <p className="text-sm text-gray-500">
                      Featured Article
                    </p>

                    <h3 className="font-bold text-xl mt-1">
                      Trending Now
                    </h3>

                  </div>

                  <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
                    Popular
                  </div>

                </div>

                {featuredPost && (
                  <div>

                    {featuredPost.category?.name && (
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                        {featuredPost.category.name}
                      </span>
                    )}

                    <h2 className="text-3xl font-bold text-gray-900 mt-5 leading-snug">

                      {featuredPost.title}

                    </h2>

                    <p className="text-gray-600 mt-5 leading-relaxed line-clamp-4">

                      {featuredPost.excerpt}

                    </p>

                    <div className="flex items-center justify-between mt-8">

                      <div className="flex items-center gap-2 text-gray-500 text-sm">

                        <Clock3 size={16} />

                        {new Date(
                          featuredPost.created_at
                        ).toLocaleDateString()}

                      </div>

                      <Link
                        href={`/blog/${featuredPost.slug}`}
                        className="text-blue-600 font-semibold hover:underline"
                      >
                        Read Article →
                      </Link>

                    </div>

                  </div>
                )}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* CATEGORY FILTER */}
      <section className="max-w-7xl mx-auto px-6 pt-10">

        <div className="flex gap-3 overflow-x-auto pb-2">

          <Link
            href="/"
            className="px-5 py-2.5 bg-gray-900 text-white rounded-full text-sm font-medium whitespace-nowrap"
          >
            All Articles
          </Link>

          <Link
            href="/blog/category/technology"
            className="px-5 py-2.5 bg-white border rounded-full text-sm hover:bg-gray-100 whitespace-nowrap"
          >
            Technology
          </Link>

          <Link
            href="/blog/category/ai"
            className="px-5 py-2.5 bg-white border rounded-full text-sm hover:bg-gray-100 whitespace-nowrap"
          >
            AI
          </Link>

          <Link
            href="/blog/category/startup"
            className="px-5 py-2.5 bg-white border rounded-full text-sm hover:bg-gray-100 whitespace-nowrap"
          >
            Startup
          </Link>

          <Link
            href="/blog/category/programming"
            className="px-5 py-2.5 bg-white border rounded-full text-sm hover:bg-gray-100 whitespace-nowrap"
          >
            Programming
          </Link>

        </div>

      </section>

      {/* POSTS */}
      <section
        id="latest-posts"
        className="max-w-7xl mx-auto px-6 py-14"
      >

        <div className="flex items-center justify-between mb-10">

          <div>

            <h2 className="text-4xl font-bold text-gray-900">
              Latest Articles
            </h2>

            <p className="text-gray-500 mt-2">
              Fresh content updated regularly
            </p>

          </div>

          <div className="hidden md:flex items-center gap-3 bg-white border rounded-2xl px-5 py-3">

            <TrendingUp
              size={18}
              className="text-blue-600"
            />

            <span className="font-semibold text-gray-700">
              Trending Topics
            </span>

          </div>

        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {posts.map((post: any) => (

            <article
              key={post.id}
              className="group bg-white rounded-3xl border overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition duration-300"
            >

              {/* IMAGE */}
              {/* IMAGE */}
              <div className="h-52 relative overflow-hidden">

                {post.image ? (

                  <img
                    src={`http://127.0.0.1:8000/uploads/${post.image}`}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />

                ) : (

                  <div className="w-full h-full bg-gradient-to-br from-blue-500 to-indigo-600" />

                )}

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-black/10" />

                {/* CATEGORY */}
                <div className="absolute bottom-5 left-5">

                  {post.category?.name && (
                    <span className="bg-white/90 backdrop-blur text-gray-900 px-4 py-1.5 rounded-full text-xs font-semibold">
                      {post.category.name}
                    </span>
                  )}

                </div>

              </div>

              {/* CONTENT */}
              <div className="p-7">

                <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">

                  <Clock3 size={15} />

                  {post.created_at
  ? new Date(post.created_at).toLocaleDateString()
  : "No Date"}

                </div>

                <h2 className="text-2xl font-bold text-gray-900 leading-snug line-clamp-2 group-hover:text-blue-600 transition">

                  {post.title}

                </h2>

                <p className="text-gray-600 mt-4 line-clamp-3 leading-relaxed">

                  {post.excerpt}

                </p>

                {/* TAGS */}
                {post.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-5">

                    {post.tags
                      .slice(0, 3)
                      .map((tag: any) => (
                        <span
                          key={tag.id}
                          className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs"
                        >
                          #{tag.name}
                        </span>
                      ))}

                  </div>
                )}

                {/* FOOTER */}
                <div className="flex items-center justify-between mt-8">

                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-blue-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all"
                  >
                    Read More
                    <ArrowRight size={16} />
                  </Link>

                  <div className="text-xs text-gray-400">
                    Article
                  </div>

                </div>

              </div>

            </article>

          ))}

        </div>

        {/* EMPTY */}
        {posts.length === 0 && (

          <div className="bg-white border rounded-3xl p-20 text-center mt-10">

            <h2 className="text-3xl font-bold text-gray-900">
              No Articles Found
            </h2>

            <p className="text-gray-500 mt-3">
              There are no published posts yet.
            </p>

          </div>

        )}

        {/* PAGINATION */}
        {totalPages > 1 && (

          <div className="flex justify-center items-center gap-3 mt-16 flex-wrap">

            <Link
              href={`/?page=${page - 1}`}
              className={`px-5 py-3 rounded-2xl border font-medium ${page <= 1
                  ? "pointer-events-none opacity-50 bg-gray-100"
                  : "bg-white hover:bg-gray-100"
                }`}
            >
              Previous
            </Link>

            {Array.from(
              { length: totalPages },
              (_, i) => i + 1
            ).map((pageNum) => (

              <Link
                key={pageNum}
                href={`/?page=${pageNum}`}
                className={`w-12 h-12 rounded-2xl flex items-center justify-center font-semibold transition ${pageNum === page
                    ? "bg-blue-600 text-white"
                    : "bg-white border hover:bg-gray-100"
                  }`}
              >
                {pageNum}
              </Link>

            ))}

            <Link
              href={`/?page=${page + 1}`}
              className={`px-5 py-3 rounded-2xl border font-medium ${page >= totalPages
                  ? "pointer-events-none opacity-50 bg-gray-100"
                  : "bg-white hover:bg-gray-100"
                }`}
            >
              Next
            </Link>

          </div>

        )}

      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 pb-20">

        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[40px] p-14 text-center text-white">

          <h2 className="text-4xl font-bold">
            Start Reading Better Content
          </h2>

          <p className="text-blue-100 text-lg mt-4 max-w-2xl mx-auto">
            Explore developer-focused tutorials,
            AI articles, startup stories, and modern
            web development content.
          </p>

          <Link
            href="#latest-posts"
            className="inline-flex items-center gap-2 bg-white text-blue-600 hover:bg-blue-50 transition px-8 py-4 rounded-2xl font-semibold mt-8"
          >
            Explore Articles
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>

    </div>
  );
}