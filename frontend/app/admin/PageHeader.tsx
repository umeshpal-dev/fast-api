"use client";

import Link from "next/link";

type Props = {
  title: string;
  subtitle: string;
  backUrl?: string;
};

export default function PageHeader({
  title,
  subtitle,
  backUrl = "/admin/dashboard",
}: Props) {
  return (
    <div className="bg-white border-b shadow-sm">

      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">

        <div>

          <h1 className="text-3xl font-bold text-gray-800">
            {title}
          </h1>

          <p className="text-gray-500 text-sm mt-1">
            {subtitle}
          </p>

        </div>

        <Link
          href={backUrl}
          className="border px-4 py-2 rounded-xl hover:bg-gray-100 transition"
        >
          Back
        </Link>

      </div>

    </div>
  );
}