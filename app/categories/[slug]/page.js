import { notFound } from "next/navigation";
import { Heart, BookOpen, Users, Home, UserCheck, Activity, MessageSquare, UserPlus } from "lucide-react";

const categories = {
  "community-advocacy": {
    title: "Community Advocacy",
    content: "We work to support communities by providing advocacy, guidance, and programs that empower individuals to connect and thrive.",
    icon: <Users size={48} className="text-blue-600" />,
  },
  "immigration-advice": {
    title: "Immigration Advice",
    content: "We provide essential guidance for migrants and refugees, ensuring they have access to the right information and services.",
    icon: <UserCheck size={48} className="text-blue-600" />,
  },
  "mental-health": {
    title: "Mental Health Advocacy and Counselling",
    content: "Our counselling and advocacy services ensure that everyone has access to mental health support in a safe and caring environment.",
    icon: <Activity size={48} className="text-blue-600" />,
  },
  "semi-independent-accommodation": {
    title: "Semi-Independent Accommodation",
    content: "We provide safe and supportive housing solutions for young people transitioning into independence.",
    icon: <Home size={48} className="text-blue-600" />,
  },
  "youth-projects": {
    title: "Youth Activity Projects",
    content: "Our youth activity projects focus on engaging young people in meaningful and developmental activities.",
    icon: <UserPlus size={48} className="text-blue-600" />,
  },
  "education-projects": {
    title: "Education Projects",
    content: "Education is key. We run programs to support learning and skills development for all age groups.",
    icon: <BookOpen size={48} className="text-blue-600" />,
  },
  "our-stories": {
    title: "Our Stories",
    content: "Read inspiring stories from our community members who have been positively impacted by our initiatives.",
    icon: <MessageSquare size={48} className="text-blue-600" />,
  },
  donate: {
    title: "Donate or Buy",
    content: "Support our mission through donations or by purchasing from us. Every contribution makes a difference.",
    icon: <Heart size={48} className="text-blue-600" />,
  },
};

export default function CategoryPage({ params }) {
  const category = categories[params.slug];

  if (!category) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-white to-blue-50 flex items-center justify-center px-6 py-20">
      <div className="max-w-3xl bg-white/70 backdrop-blur-md rounded-2xl shadow-xl p-12 text-center">
        <div className="flex justify-center mb-6">{category.icon}</div>
        <h1 className="text-4xl font-bold text-gray-900 mb-6">{category.title}</h1>
        <p className="text-lg text-gray-700 leading-relaxed">{category.content}</p>
      </div>
    </main>
  );
}
