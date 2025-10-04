// app/components/ResettlementRoutes.tsx
"use client";

import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";

export default function ResettlementRoutes() {
  return (
    <section className="relative py-30 px-6 bg-gradient-to-b from-indigo-50 via-white to-white overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-200/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto text-center">
        {/* Intro Message */}
        <h1 className="text-3xl sm:text-5xl font-bold text-gray-900 leading-snug tracking-tight">
          Supporting Refugees & Asylum Seekers
        </h1>
        <p className="mt-4 text-lg sm:text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto">
          Our dedicated team provides{" "}
          <span className="font-semibold text-blue-600">
            compassion, guidance, and essential services
          </span>{" "}
          to those who need it most.
        </p>

        {/* Highlighted Statement */}
        <div className="mt-6">
          <span className="inline-block text-2xl sm:text-3xl font-bold">
            Get in touch today!
          </span>
        </div>

        {/* Decorative Divider */}
        <div className="mt-12 flex items-center justify-center gap-3">
          <span className="w-14 h-[2px] bg-blue-400"></span>
          <span className="text-blue-700 font-semibold text-sm uppercase tracking-wider">
            Information & Support
          </span>
          <span className="w-14 h-[2px] bg-blue-400"></span>
        </div>


        {/* Article Link */}
        <div className="mt-25 max-w-4xl  ">
          
        {/* Title */}
        <h2 className="mt-12 text-3xl sm:text-4xl font-bold text-gray-900 leading-tight text-left my-5 ">
          Resettlement Routes For Afghan Nationals
        </h2>
          <Link
            href="/dari-article"
            className="group flex items-center gap-3 w-full sm:w-auto px-6 py-4 shadow bg-white rounded-2xl text-blue-600 font-medium hover:bg-blue-50 hover:shadow-sm transition-all border-l-4 border-r-4 border-blue-600"
          >
            <FileText className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform " />
            <span>Article Written In Dari – CLICK HERE</span>
            <ArrowRight className="w-5 h-5 text-blue-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
          </Link>
        </div>
      </div>
    </section>
  );
}
