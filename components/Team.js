"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";

// Sample Data
const ceo = {
  name: "Fahima Zaheen",
  role: "Chief Executive Officer",
  img: "https://images.unsplash.com/photo-1758986264662-c1ec2d188586?q=80&w=663&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  bio: "Fahima gained higher qualifications in Media and Sociology. She has been supporting refugees and asylum seekers since the 1990s. Her work involves advocacy, project management, and community engagement. Fahima believes in empowering communities and ensuring that every individual has access to education, health, and social services.",
};

const managers = [
  {
    name: "Masumah Mojaddedi",
    role: "Education Project Manager",
    img: "https://images.unsplash.com/photo-1758968571011-af0157c61d7b?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio: "Masumah manages Paiwand’s Education Services across all year groups. She develops curriculum support programs, organizes workshops, and ensures that education projects are inclusive and effective.",
  },
  {
    name: "Ramzia Akbari-Noor (MBACP)",
    role: "Mental Health Project Manager & Senior Counsellor",
    img: "https://images.unsplash.com/photo-1758968571011-af0157c61d7b?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio: "Ramzia provides culturally sensitive counselling and manages mental health projects. She supervises a team of counselors and develops programs tailored to community needs.",
  },
];

const staff = [
  {
    name: "Amina Khan",
    role: "Operations Officer",
    img: "https://images.unsplash.com/photo-1758968571011-af0157c61d7b?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio: "Amina coordinates day-to-day project operations and logistics. She ensures smooth workflow, monitors deadlines, and supports the management team.",
  },
  {
    name: "Bilal Ahmad",
    role: "Communications Officer",
    img: "https://images.unsplash.com/photo-1758968571011-af0157c61d7b?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio: "Bilal handles outreach, social media, and communications. He creates content, manages campaigns, and ensures the organization maintains a strong public presence.",
  },
];

const volunteers = [
  {
    name: "John Doe",
    role: "Volunteer Coordinator",
    img: "https://images.unsplash.com/photo-1758968571011-af0157c61d7b?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio: "John supports events, volunteer scheduling, and community programs. He ensures that volunteers are trained, informed, and empowered to make an impact.",
  },
  {
    name: "Jane Smith",
    role: "Community Volunteer",
    img: "https://images.unsplash.com/photo-1758968571011-af0157c61d7b?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio: "Jane works with families to support integration and mentoring. She provides guidance, organizes community activities, and fosters a welcoming environment.",
  },
];

// Clickable Profile Card with Dialog
function PersonCard({ person, compact = false }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="bg-white rounded-2xl border border-blue-100  hover:shadow-lg transition-shadow duration-300 p-5 flex flex-col items-center text-center cursor-pointer"
        >
          <Image
            src={person.img}
            alt={person.name}
            width={compact ? 90 : 110}
            height={compact ? 90 : 110}
            className="rounded-full object-cover mb-3 border border-gray-200"
          />
          <h3 className={compact ? "text-base font-semibold" : "text-lg font-semibold"}>
            {person.name}
          </h3>
          <p className="text-gray-500 text-sm">{person.role}</p>
          <p className="text-gray-700 text-xs mt-1 line-clamp-2">{person.bio}</p>
        </motion.div>
      </DialogTrigger>

      <DialogContent className="sm:max-w-lg w-full bg-white rounded-2xl p-6 shadow-2xl">
        <DialogHeader className="flex flex-col items-center text-center">
          <DialogTitle className="text-2xl font-bold text-gray-900">{person.name}</DialogTitle>
          <DialogDescription className="text-gray-500 text-md mb-4">{person.role}</DialogDescription>
        </DialogHeader>

        {/* Full profile content */}
        <div className="flex flex-col items-center text-center mt-2">
          <Image
            src={person.img}
            alt={person.name}
            width={128}
            height={128}
            className="rounded-full object-cover border-2 border-gray-200 shadow-md mb-4"
          />
          <p className="text-gray-700 text-sm leading-relaxed">{person.bio}</p>

          {/* Optional Buttons */}
          {/* <div className="flex gap-4 mt-6 flex-wrap justify-center">
            <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
              Message
            </button>
            <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition">
              View LinkedIn
            </button>
          </div> */}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// CEO Card (non-clickable, can be made clickable similarly)
function CEOCard({ person }) {
  return (
    <div className="bg-whie border border-blue-300 rounded-3xl shadow-sm p-8 flex flex-col md:flex-row items-center md:items-start md:gap-8 max-w-3xl mx-auto mb-12">
      <Image
        src={person.img}
        alt={person.name}
        width={20}
        height={20}
        className="rounded-full w-80 h-20  border-2 border-gray-200 shadow-md"
      />
      <div className="mt-4 md:mt-0 text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{person.name}</h2>
        <p className="text-cyan-600 text-md mt-1">{person.role}</p>
        <p className="mt-3 text-gray-700 text-sm leading-relaxed">{person.bio}</p>
      </div>
    </div>
  );
}

// Main Team Page
export default function TeamPage() {
  const sections = [
    { title: "Project Managers", people: managers },
    { title: "Our Staff", people: staff },
    { title: "Our Volunteers", people: volunteers, compact: true },
  ];

  return (
    <main className="min-h-screen text-gray-900 px-6 py-12 font-sans">
      {/* Header */}
      <header className="max-w-3xl mx-auto text-center my-15 ">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">Meet <span className="text-blue-600">Paiwand&apos;s </span>Team</h1>
        <p className="text-gray-500 mt-2 text-md md:text-lg">CEO • Project Managers • Staff • Volunteers</p>
      </header>

      {/* CEO */}
      <CEOCard person={ceo} />

      {/* Other Sections */}
      {sections.map((section) => (
        <section key={section.title} className="max-w-7xl mx-auto mb-12">
          <h2 className="text-2xl md:text-3xl font-bold my-20 mt-40 mb-6 text-gray-900 text-left">{section.title}</h2>
          <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6`}>
            {section.people.map((p) => (
              <PersonCard key={p.name} person={p} compact={section.compact} />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
