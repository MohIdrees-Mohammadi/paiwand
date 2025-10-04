"use client";

import Link from "next/link";
import { Heart, BookOpen, Users, Home, UserCheck, Activity, MessageSquare, UserPlus } from "lucide-react";

const categories = [
  {
    title: "Community Advocacy",
    slug: "community-advocacy",
    description: "Support and connect with your community.",
    icon: <Users size={36} />,
  },
  {
    title: "Immigration Advice",
    slug: "immigration-services",
    description: "Guidance for migrants and refugees.",
    icon: <UserCheck size={36} />,
  },
  {
    title: "Mental Health Advocacy and Counselling",
    slug: "mental-health",
    description: "Support for mental health and wellbeing.",
    icon: <Activity size={36} />,
  },
  {
    title: "Semi-Independent Accommodation",
    slug: "semi-independ",
    description: "Safe housing for young people.",
    icon: <Home size={36} />,
  },
  {
    title: "Youth Activity Projects",
    slug: "youth-projects",
    description: "Engaging projects for youth development.",
    icon: <UserPlus size={36} />,
  },
  {
    title: "Education Projects",
    slug: "education-projects",
    description: "Educational support and programs.",
    icon: <BookOpen size={36} />,
  },
  {
    title: "Our Stories",
    slug: "our-stories",
    description: "Stories from our community members.",
    icon: <MessageSquare size={36} />,
  },
  {
    title: "Donate or Buy",
    slug: "donate",
    description: "Support our cause through donations.",
    icon: <Heart size={36} />,
  },
];

export default function WorkCategories() {
  return (
    <section className="min-h-[80vh] pt-20 px-6 bg-gradient-to-tr from-gray-50 to-blue-50">
      <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Working Area</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto cursor-pointer pb-20">
        {categories.map((cat, index) => (
          <Link key={index} href={`/${cat.slug}`}>
            <div className="backdrop-blur-md bg-white/20 border border-blue-100 rounded-2xl p-8 flex flex-col items-center text-center transition-transform transform hover:-translate-y-3 hover:shadow-2xl duration-300">
              <div className="mb-4 text-blue-600">{cat.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">{cat.title}</h3>
              <p className="text-gray-700">{cat.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
                                                                              