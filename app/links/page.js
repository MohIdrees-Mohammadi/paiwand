// app/components/UsefulLinks.tsx
"use client";

import Link from "next/link";

const usefulLinksData = {
  mentalHealth: [
    { name: "Mind in Harrow", url: "#" },
    { name: "Multilingual Wellbeing Services", url: "#" },
    { name: "Brent-IAPT", url: "#" },
    { name: "Barnet, Enfield and Haringey Mental Health Trust", url: "#" },
    { name: "iCope", url: "#" },
    { name: "Bereavement Care – Harrow", url: "#" },
    { name: "The Tavistock and Portman Centre", url: "#" },
    { name: "Centre for ADHD & Autism Support", url: "#" },
    { name: "Hounslow Crisis Assessment Treatment Team", url: "#" },
  ],
  medicalCare: [
    { name: "NHS North West London CCG", url: "#" },
    { name: "Afghan Healthcare Professional Association-UK", url: "#" },
    { name: "Doctors of the World", url: "#" },
    { name: "Muslim Doctors Association", url: "#" },
    { name: "H4ALL", url: "#" },
    { name: "British Red Cross", url: "#" },
  ],
  refugees: [
    { name: "Refugee Council", url: "#" },
    { name: "Ealing Community and Voluntary Service", url: "#" },
    { name: "College of North West London", url: "#" },
    { name: "Barnet Refugee Service", url: "#" },
    { name: "Salisbury World", url: "#" },
    { name: "South London Refugee Association", url: "#" },
    { name: "Islamic Resource Centre", url: "#" },
    { name: "The Cotton Tree", url: "#" },
    { name: "Jesuit Refugee Service", url: "#" },
    { name: "Harrow Horizons", url: "#" },
    { name: "Modern Slavery Support – Team Hestia", url: "#" },
    { name: "Home-Start (Barnet)", url: "#" },
  ],
  childrenYoungPeople: [
    { name: "Brent Care Planning", url: "#" },
    { name: "Greenfields Children's Centre", url: "#" },
    { name: "Young Harrow Foundation", url: "#" },
    { name: "Young Roots", url: "#" },
    { name: "Mosaic LGBT Youth Centre", url: "#" },
    { name: "Habitat4U", url: "#" },
    { name: "Securing Success", url: "#" },
  ],
  womenGirls: [
    { name: "Solace Women's Aid", url: "#" },
    { name: "Iranian & Kurdish Women's Rights Organisation (IKWRO)", url: "#" },
    { name: "Dawn Charitable Trust", url: "#" },
  ],
  education: [
    { name: "Harrow College", url: "#" },
    { name: "Park High School", url: "#" },
    { name: "Edgware Primary School", url: "#" },
    { name: "Securing Success", url: "#" },
  ],
  covid: [
    {
      name: "Covid-19 Information",
      url: "#",
      description: "To get more information about vaccines and other details, click here",
    },
  ],
};

export default function UsefulLinks() {
  const renderLinks = (links) => (
    <ul className="space-y-2">
      {links.map((link) => (
        <li key={link.name}>
          <Link
            href={link.url}
            className="text-blue-600 hover:text-blue-800 underline"
          >
            {link.name}
          </Link>
          {link.description && <p className="text-gray-600 text-sm">{link.description}</p>}
        </li>
      ))}
    </ul>
  );

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-8">Useful Links</h1>

      <div className="grid md:grid-cols-2 gap-10">
        <section>
          <h2 className="text-xl font-semibold mb-4">Mental Health Support</h2>
          {renderLinks(usefulLinksData.mentalHealth)}
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">Medical Care</h2>
          {renderLinks(usefulLinksData.medicalCare)}
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">Organisations Supporting Refugees</h2>
          {renderLinks(usefulLinksData.refugees)}
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">Services for Children & Young People</h2>
          {renderLinks(usefulLinksData.childrenYoungPeople)}
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">Support for Women & Girls</h2>
          {renderLinks(usefulLinksData.womenGirls)}
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">Education</h2>
          {renderLinks(usefulLinksData.education)}
        </section>

        <section className="md:col-span-2">
          <h2 className="text-xl font-semibold mb-4">Covid-19</h2>
          {renderLinks(usefulLinksData.covid)}
        </section>
      </div>
    </div>
  );
}
