"use client";

import HeroBanner from "@/components/HeroBanner";
import {
  Heart,
  Stethoscope,
  Users,
  BookOpen,
  Female,
  School,
  Virus,
} from "lucide-react";
import Masonry from "react-masonry-css";

export default function UsefulLinks() {
  const sections = [
    {
      title: "Mental health support",
      color: "from-pink-500 to-red-500",
      icon: <Heart className="w-6 h-6 text-white" />,
      links: [
        { name: "Mind in Harrow - advice and support", url: "#" },
        { name: "Multilingual Wellbeing Services - culturally appropriate ways", url: "#" },
        { name: "Brent-IAPT - free talking therapy", url: "#" },
        { name: "Barnet, Enfield and Haringey Trust", url: "#" },
        { name: "iCope - confidential help for stress & anxiety", url: "#" },
        { name: "Bereavement Care – Harrow", url: "#" },
        { name: "The Tavistock and Portman Centre", url: "#" },
        { name: "Centre for ADHD & Autism Support", url: "#" },
        { name: "Hounslow Crisis Assessment Team", url: "#" },
      ],
    },
    {
      title: "Medical care",
      color: "from-green-500 to-emerald-600",
      icon: <Stethoscope className="w-6 h-6 text-white" />,
      links: [
        { name: "NHS North West London CCG", url: "#" },
        { name: "Afghan Healthcare Professional Association-UK", url: "#" },
        { name: "Doctors of the World", url: "#" },
        { name: "Muslim Doctors Association", url: "mailto:rubashahid@googlemail.com" },
        { name: "H4ALL - health and wellbeing", url: "#" },
        { name: "British Red Cross - health services", url: "#" },
      ],
    },
    {
      title: "Organisations supporting refugees & asylum seekers",
      color: "from-blue-500 to-indigo-600",
      icon: <Users className="w-6 h-6 text-white" />,
      links: [
        { name: "Refugee Council", url: "#" },
        { name: "Ealing Community and Voluntary Service", url: "#" },
        { name: "College of North West London", url: "#" },
        { name: "Barnet Refugee Service", url: "#" },
        { name: "Salusbury World - school-based refugee charity", url: "#" },
        { name: "South London Refugee Association", url: "#" },
        { name: "Islamic Resource Centre", url: "#" },
        { name: "The Cotton Tree - sensitive support", url: "#" },
        { name: "Jesuit Refugee Service", url: "#" },
        { name: "Harrow Horizons", url: "#" },
        { name: "Modern Slavery Response Team – Hestia", url: "#" },
        { name: "Home-Start (Barnet)", url: "#" },
      ],
    },
    {
      title: "Services for children & young people",
      color: "from-purple-500 to-pink-600",
      icon: <BookOpen className="w-6 h-6 text-white" />,
      links: [
        { name: "Brent Care Planning", url: "#" },
        { name: "Greenfields Children’s Centre", url: "#" },
        { name: "Young Harrow Foundation", url: "#" },
        { name: "Young Roots - support for young refugees", url: "#" },
        { name: "Mosaic LGBT Youth Centre", url: "#" },
        { name: "Habitat4U - semi-independent accommodation", url: "#" },
        { name: "Securing Success - educational support", url: "#" },
      ],
    },
    {
      title: "Support for women & girls",
      color: "from-pink-600 to-rose-500",
      // icon: <Female className="w-6 h-6 text-white" />,
      links: [
        { name: "Solace Women’s Aid", url: "#" },
        { name: "IKWRO - rights for Middle Eastern & Afghan women", url: "#" },
        { name: "Dawn Charitable Trust", url: "#" },
      ],
    },
    {
      title: "Education",
      color: "from-indigo-500 to-blue-600",
      icon: <School className="w-6 h-6 text-white" />,
      links: [
        { name: "Harrow College", url: "#" },
        { name: "Park High School", url: "#" },
        { name: "Edgware Primary School", url: "#" },
        { name: "Securing Success - education", url: "#" },
      ],
    },
    {
      title: "Covid-19",
      color: "from-yellow-500 to-orange-500",
      // icon: <Virus className="w-6 h-6 text-white" />,
      links: [
        { name: "Click here for more info on vaccines", url: "#" },
      ],
    },
  ];

  const breakpointColumnsObj = {
    default: 3,
    1024: 2,
    640: 1
  };

  return (
    <>
      <HeroBanner
        heading="Useful Links & Services"
        paragraph="Find trusted health, education, and community resources designed to support refugees, asylum seekers, and families across North West London. From mental health support to education and women's services, explore the guidance you need in one place."
        button="Explore Resources"
        link="#resources"
      />

      <section className="px-6 py-22 bg-gray-50 min-h-screen ">
        <div className="max-w-7xl mx-auto">
          <Masonry
            breakpointCols={breakpointColumnsObj}
            className="flex -ml-6 w-auto"
            columnClassName="pl-6 bg-clip-padding"
          >
            {sections.map((section, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 overflow-hidden mb-6"
              >
                <div className={`flex items-center gap-3 px-5 py-4 bg-gradient-to-r ${section.color}`}>
                  <div className="bg-white/20 p-2 rounded-lg">{section.icon}</div>
                  <h3 className="text-lg font-semibold text-white">{section.title}</h3>
                </div>

                <ul className="p-5 space-y-2">
                  {section.links.map((link, i) => (
                    <li key={i}>
                      <a
                        href={link.url}
                        className="flex items-center gap-2 text-gray-700 hover:bg-blue-50 hover:text-blue-700 px-3 py-2 rounded-lg transition"
                      >
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Masonry>
        </div>
      </section>
    </>
  );
}
