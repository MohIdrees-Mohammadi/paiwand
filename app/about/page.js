"use client";

import TeamPage from "@/components/Team";
import Link from "next/link";

export default function about() {
  return (
    <section className="relative">
      {/* Hero Section */}
      <div
        className="relative bg-cover bg-center h-[500px] flex items-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-l from-blue-700/70 via-blue-500/40 to-black/90 blur-in-lg" />
        <div className="relative max-w-6xl mx-auto px-6 text-white z-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
            About Afghan Association Paiwand Ltd
          </h1>
          <p className="mt-6 text-lg sm:text-xl max-w-3xl">
            Established in 2002, run by and for the refugee community, Paiwand
            is a charity and community organisation in North West London. For
            over 21 years, we have supported refugees, asylum seekers, and
            migrants in building a happy life in the UK.
          </p>
        </div>
      </div>

      {/* Our Story + Video */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
        {/* Story */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Story</h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              In 2002, a group of six friends who had fled conflict in
              Afghanistan persuaded a local school in Edgware to let them use
              their classrooms. They created a safe place for local refugee
              parents and children to learn and rebuild their lives.
            </p>
            <p>
              Over the years, Paiwand has grown into an organisation that now
              serves over 2,000 people annually across North West London,
              providing education, legal advice, and vital community support.
            </p>
            <p>
              Our mission continues: to stand in solidarity with refugees and
              vulnerable asylum seekers, helping them settle and thrive in a new
              environment.
            </p>
          </div>
        </div>

        {/* Video */}
        <div>
          <span className="text-sm text-gray-900 font-medium mb-3 block">
            A Trusted Community Organisation Serving Refugees in North West
            London
          </span>
          <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/your-video-id"
              title="About Paiwand"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>

      {/* Our Values & Services */}
      <div className="bg-gradient-to-b from-blue-500 to-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          {/* Values */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Our Values
            </h2>
            <ul className="space-y-4 text-gray-700">                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        
              <li>
                <strong>Friendship –</strong> We stand in solidarity and
                friendship alongside all refugees and migrants.
              </li>
              <li>
                <strong>Belief –</strong> We believe in every person’s dreams
                and their ability to achieve them.
              </li>
              <li>
                <strong>Courage –</strong> We are inspired by the courage we see
                every day in the people we help.
              </li>
              <li>
                <strong>Peace –</strong> We respect everyone wholeheartedly and
                peacefully, regardless of nationality, beliefs, or politics.
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Our Services
            </h2>
            <p className="text-gray-700 mb-4">
              Paiwand provides a variety of services for adults and children in
              the community, including a Saturday school where classes range
              from Pashto and Dari to maths and English. We also support
              teenagers living alone in the UK and adults facing challenges such
              as:
            </p>
            <ul className="list-disc list-inside text-gray-900 space-y-2">
              <li>Housing and Benefits</li>
              <li>Mental Health</li>
              <li>Employment</li>
              <li>Immigration</li>
              <li>Learning English</li>
            </ul>
          </div>
        </div>

        {/* Accreditation */}
        <div className="max-w-7xl mx-auto px-6 mt-12">
          <div className="bg-gradient-to-l from-blue-400 to-blue-500 border shadow-sm rounded-lg p-6">
            <h2 className="text-xl font-bold text-gray-100 mb-3">
              Accreditation
            </h2>
            <p className="text-gray-100">
              ICO Reg No: <strong>Z3838429</strong> <br />
              OISC Reg No: <strong>N201000017</strong> <br />
              Paiwand is a member of the Immigration Law Practitioners’
              Association (ILPA).
            </p>
          </div>
        </div>
      </div>
      <TeamPage />
    </section>
  );
}
