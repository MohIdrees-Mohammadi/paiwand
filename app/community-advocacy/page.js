// app/community-advocacy/page.tsx
"use client";

import Image from "next/image";
import { CheckCircle } from "lucide-react";

export default function CommunityAdvocacy() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="relative py-16">
        <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-20 ">
          <div>
            <div className="border-blue-700 border-l-8 pl-2 bg-blue-300 py-3 mb-10 rounded-tr-md rounded-br-md">
              <h1 className="text-4xl font-extrabold ">
              Community Advocacy Service
            </h1>
            </div>
            <p className="text-lg lg:text-xl leading-relaxed mb-6">
              Serving refugees, asylum seekers, and migrants across London, our
              Community Advocacy project aims to empower vulnerable individuals
              and their families to enhance their life chances and choices.
            </p>
            <p className="text-lg lg:text-xl leading-relaxed">
              Our service covers a variety of issues, including benefits,
              housing, employment, and translation needs.  
              Get in touch today by emailing any enquiries to  
              <a
                href="mailto:asya.tawqeer@paiwand.com"
                className="text-blue-700 font-semibold hover:underline ml-1"
              >
                asya.tawqeer@paiwand.com
              </a>
              .
            </p>
          </div>
          <div className="relative">
            <Image
              src="/book.png"
              alt="Community Advocacy"
              width={500}
              height={600}
              className="rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Empowering Individuals */}
      <section className="container mx-auto px-6 lg:px-12 py-16 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="border-blue-700 border-l-8 pl-2 bg-blue-300 py-3 mb-10 rounded-tr-md rounded-br-md" >
          <h2 className="text-4xl font-extrabold text-gray-900 ">
            Empowering Individuals
          </h2>

          </div>
          <p className="mb-6 text-lg lg:text-xl leading-relaxed">
            At Paiwand, our team stand in solidarity and friendship with all
            refugees, asylum seekers, and migrants. Through our various advocacy
            projects and services, we uphold the following values:
          </p>
          <ul className="space-y-4 text-gray-700">
            {[
              "Holistic and Integrated Support",
              "Person-Centred Empowerment",
              "Equal Rights for All",
              "Passion and Commitment about Individuals",
            ].map((item, idx) => (
              <li key={idx} className="flex items-center gap-3">
                <CheckCircle className="text-green-500 w-6 h-6" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <Image
            src="/community.jpg"
            alt="Empowering Individuals"
            width={500}
            height={400}
            className="rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* What We Do */}
      <section className="bg-white py-16 mb-10 border-t border-gray-200">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="border-blue-700 border-l-8 pl-2 bg-blue-300 py-3 mb-10 rounded-tr-md rounded-br-md">
          <h2 className="text-4xl font-extrabold text-gray-900">
            What We Do
          </h2>

          </div>
          <ul className="grid md:grid-cols-2 gap-6 text-lg">
            {[
              "Confidential Information and Advice",
              "One-to-One Casework in relation to Benefits, Housing, Employment, and Other Needs",
              "Communication and Liaison with Local Authorities and Statutory Bodies",
              "Assistance Writing Letters and Filling out Forms",
            ].map((item, idx) => (
              <li
                key={idx}
                className="flex items-start text-lg lg:text-xl gap-3 p-4 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition"
              >
                <CheckCircle className="text-blue-600 w-6 h-6 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
