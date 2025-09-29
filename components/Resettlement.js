// app/components/ResettlementRoutes.tsx
"use client";

import Link from "next/link";

export default function ResettlementRoutes() {
  return (
    <section className="relative py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* Intro Message */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-snug">
          Supporting Refugees & Asylum Seekers
        </h1>
        <p className="mt-4 text-lg sm:text-xl text-gray-700 leading-relaxed">
          Our dedicated team provides{" "}
          <span className="font-semibold text-indigo-700">
            compassion, guidance, and essential services
          </span>{" "}
          to those who need it most.
        </p>

        {/* Highlighted Statement (Not a Button) */}
        <div className="mt-6">
          <span className="block text-2xl sm:text-3xl font-bold text-indigo-600">
            Get in touch today!
          </span>
        </div>

        {/* Decorative Divider */}
        <div className="mt-10 flex items-center justify-center gap-3">
          <span className="w-12 h-[2px] bg-indigo-400"></span>
          <span className="text-indigo-600 font-medium text-sm uppercase tracking-wide">
            Information & Support
          </span>
          <span className="w-12 h-[2px] bg-indigo-400"></span>
        </div>

        {/* Title */}
        <h2 className="mt-12 text-3xl sm:text-4xl font-bold text-gray-900">
          Resettlement Routes For Afghan Nationals
        </h2>

        {/* Article Link */}
        <div className="mt-8 flex justify-center">
          <Link
            href="/dari-article"
            className="w-full sm:w-auto px-6 py-4 bg-white rounded-xl shadow-md border border-gray-200 text-indigo-700 font-medium hover:bg-indigo-50 hover:shadow-lg transition-all"
          >
            📄 Article Written In Dari – CLICK HERE
          </Link>
        </div>
      </div>
    </section>
  );
}
