import Image from "next/image";

const ceo = {
  name: "Fahima Zaheen",
  role: "Chief Executive Officer",
  img: "https://source.unsplash.com/300x300/?woman,portrait,smile", // Unsplash
  bio: "Fahima gained higher qualifications in Media and Sociology ... supporting refugees and asylum seekers since the 1990s.",
};

const managers = [
  {
    name: "Masumah Mojaddedi",
    role: "Education Project Manager",
    img: "https://source.unsplash.com/300x300/?teacher,woman,portrait",
    bio: "With experience across all year groups, Masumah manages Paiwand’s Education Services.",
  },
  {
    name: "Ramzia Akbari-Noor (MBACP)",
    role: "Mental Health Project Manager & Senior Counsellor",
    img: "https://source.unsplash.com/300x300/?counsellor,woman,portrait",
    bio: "Ramzia provides faith and culturally sensitive counselling and manages mental health projects.",
  },
];

const staff = [
  {
    name: "Amina Khan",
    role: "Operations Officer",
    img: "https://source.unsplash.com/300x300/?businesswoman,office",
    bio: "Amina coordinates day-to-day project operations and logistics.",
  },
  {
    name: "Bilal Ahmad",
    role: "Communications Officer",
    img: "https://source.unsplash.com/300x300/?man,portrait,office",
    bio: "Bilal handles outreach, social media and communications.",
  },
];

const volunteers = [
  {
    name: "John Doe",
    role: "Volunteer Coordinator",
    img: "https://source.unsplash.com/300x300/?man,volunteer,portrait",
    bio: "Supports events and volunteer scheduling.",
  },
  {
    name: "Jane Smith",
    role: "Community Volunteer",
    img: "https://source.unsplash.com/300x300/?woman,volunteer,portrait",
    bio: "Works with families to support integration and mentoring.",
  },
];

function CEOCard({ person }) {
  return (
    <section className="max-w-5xl mx-auto mb-16">
      <div className="relative bg-white/10 backdrop-blur-xl border border-sky-300/30 text-white rounded-3xl shadow-2xl p-10 flex flex-col items-center md:flex-row md:items-start md:gap-10 hover:scale-[1.02] transition-transform duration-300">
        <div className="relative">
          <Image
            src={person.img}
            alt={person.name}
            width={220}
            height={220}
            className="rounded-full object-cover border-4 border-sky-400 shadow-lg"
          />
          <div className="absolute inset-0 rounded-full ring-2 ring-sky-400 animate-pulse"></div>
        </div>
        <div className="mt-6 md:mt-0 text-center md:text-left">
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-sky-300 to-cyan-200 bg-clip-text text-transparent">
            {person.name}
          </h2>
          <p className="text-sky-200 font-semibold mt-2">{person.role}</p>
          <p className="text-sm text-gray-200 mt-4 leading-relaxed">{person.bio}</p>
        </div>
      </div>
    </section>
  );
}

function PersonCard({ person, compact = false }) {
  return (
    <article className="bg-white/10 backdrop-blur-md border border-sky-200/20 text-white rounded-2xl shadow-lg hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 p-6 flex flex-col items-center">
      <Image
        src={person.img}
        alt={person.name}
        width={compact ? 96 : 120}
        height={compact ? 96 : 120}
        className="rounded-full object-cover mb-4 border-2 border-sky-300"
      />
      <h3 className={compact ? "text-lg font-semibold" : "text-xl font-semibold"}>
        {person.name}
      </h3>
      <p className="text-sm text-sky-200 font-medium mb-3 text-center">{person.role}</p>
      {person.bio && <p className="text-sm text-gray-200 text-center">{person.bio}</p>}
    </article>
  );
}

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-900 via-sky-800 to-cyan-900 text-white px-6 py-16">
      <header className="max-w-4xl mx-auto text-center mb-14">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-sky-300 to-cyan-200 bg-clip-text text-transparent">
          Meet Paiwand&apos;s Team
        </h1>
        <p className="text-gray-200 mt-3 text-lg">
          CEO • Project Managers • Staff • Volunteers
        </p>
      </header>

      {/* CEO */}
      <CEOCard person={ceo} />

      {/* Managers */}
      <section className="max-w-6xl mx-auto mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">Project Managers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {managers.map((m) => (
            <PersonCard key={m.name} person={m} />
          ))}
        </div>
      </section>

      {/* Staff */}
      <section className="max-w-6xl mx-auto mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">Our Staff</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {staff.map((s) => (
            <PersonCard key={s.name} person={s} />
          ))}
        </div>
      </section>

      {/* Volunteers */}
      <section className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Our Volunteers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {volunteers.map((v) => (
            <PersonCard key={v.name} person={v} compact />
          ))}
        </div>
      </section>
    </main>
  );
}
