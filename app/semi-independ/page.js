"use client";

import React from "react";
import Image from "next/image";
import { Mail, Phone, Users, Home, ShieldCheck, BookOpen, ClipboardList } from "lucide-react";

export default function SupportedAccommodation() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* HERO */}
      <header className="bg-gradient-to-r from-indigo-600 to-sky-500 text-white py-16">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
              Supported Accommodation Services for Young Refugees
            </h1>
            <p className="mt-4 text-base md:text-lg opacity-90">
              Turn to Afghan Association Paiwand Ltd for supported accommodation and advice. Based in Edgware,
              London, we provide emotional, cultural and linguistic support to young refugees and asylum seekers
              aged 16–21.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href="tel:02089058770"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-md shadow-sm"
                aria-label="Call main office"
              >
                <Phone size={18} />
                0208 905 8770
              </a>
              <a
                href="mailto:accommodation@paiwand.com"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-md shadow-sm"
                aria-label="Email accommodation team"
              >
                <Mail size={18} />
                accommodation@paiwand.com
              </a>
            </div>
          </div>
        </div>
      </header>

      <section className="container mx-auto px-6 lg:px-8 -mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT - WHY & HELPING */}
          <article className="lg:col-span-2 bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Users size={20} /> Helping Young People
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              Our supported accommodation service was set up to help relieve the housing shortage for homeless young
              people (16–21) within refugee and ethnic-minority communities. Many unaccompanied young refugees arrive
              having experienced trauma and face further challenges adapting to a new country. We provide culturally
              informed, trauma-aware support to help them integrate and build independence.
            </p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg">
                <h3 className="font-medium">Approach</h3>
                <p className="mt-2 text-sm text-slate-600">Culturally-sensitive support, role-model mentoring, and tailored pathway plans.</p>
              </div>
              <div className="p-4 border rounded-lg">
                <h3 className="font-medium">Safety & Wellbeing</h3>
                <p className="mt-2 text-sm text-slate-600">Support with mental health, substance misuse prevention and community integration.</p>
              </div>
            </div>

            <h3 className="mt-6 font-semibold">Supported Accommodations</h3>
            <p className="mt-2 text-sm text-slate-600">Located in pleasant Harrow neighbourhoods — shared houses with private gardens, well-decorated and close to transport.</p>

            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Single or Double Bed",
                "Wardrobe",
                "Desk",
                "Small Fridge",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 p-3 border rounded-lg bg-white">
                  <Home size={18} className="mt-1 text-sky-500" />
                  <span className="text-sm text-slate-700">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 bg-slate-50 p-4 rounded-lg border">
              <h4 className="font-semibold">Safety Certificates & Equipment</h4>
              <ul className="mt-3 text-sm text-slate-700 grid gap-2">
                <li>NICEIC Electrical Safety Certificate</li>
                <li>Gas Safety Certificate</li>
                <li>Fire Exit Signs, Smoke & Carbon Monoxide Alarms</li>
                <li>Fire Extinguishers & Kitchen Fire Blanket</li>
              </ul>
            </div>

            <h3 className="mt-6 font-semibold">Maintenance</h3>
            <p className="mt-2 text-sm text-slate-600">Repairs are carried out promptly. Note: non-accidental damage is not covered by rent or insurance.</p>
          </article>

          {/* RIGHT - Support Plans Quick Card */}
          <aside className="space-y-4">
            <div className="sticky top-6 bg-white rounded-2xl shadow-md p-4">
              <h4 className="flex items-center gap-2 font-semibold"><ShieldCheck size={18} /> Support Plans</h4>
              <p className="mt-2 text-sm text-slate-600">Realistic, culturally-aware plans that cover all spheres of life.</p>

              <ul className="mt-3 text-sm space-y-2 text-slate-700">
                <li>Building Skills & Resilience</li>
                <li>Raising Awareness of Rights & Responsibilities</li>
                <li>Communication & Overcoming Language Barriers</li>
                <li>Education, Training & Employment Support</li>
                <li>Maintaining Contact with Family & Agencies</li>
              </ul>

              <a href="#support-plans" className="mt-4 inline-block text-sm font-medium underline">Read full plans →</a>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-4">
              <h4 className="font-semibold flex items-center gap-2"><BookOpen size={18} /> Education & Life Skills</h4>
              <p className="mt-2 text-sm text-slate-600">We offer English and maths classes, Afghan mother tongue lessons, and practical life skills.</p>
              <ul className="mt-3 text-sm text-slate-700 space-y-1">
                <li>Saturday supplementary school</li>
                <li>Job application & interview support</li>
                <li>Cooking, budgeting, and wellbeing sessions</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-emerald-50 to-white border rounded-2xl p-4 text-sm">
              <h5 className="font-semibold">Admission & Referrals</h5>
              <p className="mt-2 text-slate-600">Referrals accepted from local authority and other agencies. Ages 16–21, assessed as vulnerable.</p>
              <a href="#referral" className="inline-block mt-3 text-sm font-medium underline">Referral pack & process →</a>
            </div>
          </aside>
        </div>

        {/* SUPPORT PLANS DETAIL */}
        <section id="support-plans" className="mt-10 bg-white rounded-2xl shadow-md p-6">
          <h3 className="text-xl font-semibold">Support Plans — Full Detail</h3>
          <p className="mt-3 text-sm text-slate-600">Each plan focuses on practical, emotional and social areas — tailored and reviewed regularly.</p>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "Developing relationships outside of the service",
              "Accessing education, training and employment",
              "Planning finances and household budgeting",
              "Health education including mental health and sexual health",
            ].map((text) => (
              <div key={text} className="p-4 border rounded-lg">
                <h4 className="font-medium">{text.split(" ").slice(0,3).join(" ")}</h4>
                <p className="mt-2 text-sm text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PROGRAMME AIMS */}
        <section className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-md p-6">
            <h3 className="text-lg font-semibold">Programme Aims</h3>
            <ul className="mt-4 list-disc pl-5 space-y-2 text-sm text-slate-700">
              <li>Prepare young people for transition to adult status</li>
              <li>Work with local authority services and agencies</li>
              <li>Deliver an effective resettlement programme and pathway planning</li>
              <li>Respect and celebrate culture, race and ethnicity</li>
              <li>Support within frameworks of relevant Acts and Regulations</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6">
            <h4 className="font-semibold">Quick Facts</h4>
            <div className="mt-3 text-sm text-slate-700 space-y-2">
              <div className="flex items-center gap-3"><ClipboardList size={16} /> Support sessions: min 5 hrs/week (flexible)</div>
              <div className="flex items-center gap-3"><Users size={16} /> Age group: 16–21</div>
              <div className="flex items-center gap-3"><Home size={16} /> Location: North West London</div>
            </div>
          </div>
        </section>

        {/* ADMISSION & CONTACT */}
        <section id="referral" className="mt-10 bg-white rounded-2xl shadow-md p-6">
          <h3 className="text-lg font-semibold">Admission Policies & Referrals</h3>
          <p className="mt-3 text-sm text-slate-600">Referrals are coordinated by the Housing Project Manager. On admission we conduct a welcome meeting, key work session and create a placement plan.</p>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <h5 className="font-medium">What we ask for</h5>
              <ul className="mt-2 text-sm text-slate-700 space-y-1">
                <li>Referral Form</li>
                <li>Fees & Risk Assessment</li>
                <li>Relevant reports to assist work with the young person</li>
              </ul>
            </div>

            <div className="p-4 border rounded-lg">
              <h5 className="font-medium">What happens on arrival</h5>
              <ul className="mt-2 text-sm text-slate-700 space-y-1">
                <li>Welcome meeting & property tour</li>
                <li>Keys & emergency contacts</li>
                <li>Key work session within 48 hours</li>
              </ul>
            </div>

            <div className="p-4 border rounded-lg">
              <h5 className="font-medium">Contact</h5>
              <p className="mt-2 text-sm text-slate-700">Housing Manager: 07538 573820</p>
              <a href="mailto:accommodation@paiwand.com" className="mt-2 inline-block text-sm font-medium underline">Email us</a>
            </div>
          </div>
        </section>

        <footer className="mt-10 mb-20 text-center text-sm text-slate-500">
          <p>Designed for Afghan Association Paiwand Ltd — replace contact details and images with live assets when ready.</p>
        </footer>
      </section>
    </main>
  );
}
