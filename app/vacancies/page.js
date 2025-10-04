"use client";

import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Users,
  BookOpen,
  Scale,
  Briefcase,
  HeartHandshake,
  GraduationCap,
  Camera,
  Laptop,
  Gavel,
} from "lucide-react";
import HeroBanner from "@/components/HeroBanner";

const volunteerRoles = [
  {
    title: "Placement Trainee Counsellor",
    icon: HeartHandshake,
    content:
      "Support the counselling team by providing trainee support under supervision. Great opportunity for students looking for practical placement hours and experience in community counselling.",
    apply: "#",
  },
  {
    title: "ESOL Class Volunteer / Monitor",
    icon: BookOpen,
    content:
      "Assist teachers during English classes, help with classroom setup, provide one-on-one support to learners, and monitor attendance.",
    apply: "#",
  },
  {
    title: "Volunteer Community Advocate",
    icon: Users,
    content:
      "Work directly with community members, helping them navigate housing, welfare, and other local services. Training and support provided.",
    apply: "#",
  },
  {
    title: "Immigration Volunteer",
    icon: Scale,
    content:
      "Support our legal and immigration team with admin work, research, and assisting clients. Ideal for law students or those interested in immigration rights.",
    apply: "#",
  },
  {
    title: "Volunteer Relationships Leader",
    icon: Briefcase,
    content:
      "Help manage partnerships with local organisations, donors, and supporters. Perfect for someone with communication and networking skills.",
    apply: "#",
  },
  {
    title: "Volunteer Youth Projects",
    icon: GraduationCap,
    content:
      "Work with young people through activities, mentoring, and events. Help create a safe and inspiring space for refugee and migrant youth.",
    apply: "#",
  },
  {
    title: "Media Volunteer",
    icon: Camera,
    content:
      "Assist in creating content for social media, website updates, and newsletters. Great for creatives with skills in design, writing, or video editing.",
    apply: "#",
  },
  {
    title: "Volunteer Information Technology",
    icon: Laptop,
    content:
      "Provide IT support, help maintain systems, and train staff in essential software. Excellent for students or IT professionals wanting hands-on experience.",
    apply: "#",
  },
  {
    title: "Pro Bono Solicitor or Barrister",
    icon: Gavel,
    content:
      "Offer legal expertise on a voluntary basis. Support asylum seekers and refugees with legal advice, representation, and compliance matters.",
    apply: "#",
  },
];

const vacancies = [
  { src: "/mentor.jpg", alt: "Mentoring session" },
  { src: "/immigration.jpg", alt: "Immigration support" },
  { src: "/child.jpg", alt: "Children activities" },
  { src: "/child_2.jpg", alt: "Sports for kids" },
];

const volunteerImages = [
  { src: "/vac_1.jpg", alt: "Helping hands" },
  { src: "/vac_2.jpg", alt: "Food distribution" },
  { src: "/vac_3.jpg", alt: "Volunteer team" },
  { src: "/vac_4.jpg", alt: "Community support" },
];

const paidVacancies = [
  {
    id: "item-1",
    title: "Saturday School Maths and English Teacher (Part-Time)",
    description:
      "We are looking for a dedicated part-time teacher to support children in maths and English during Saturday school. Applicants should have prior teaching experience.",
  },
  {
    id: "item-2",
    title: "Saturday School Supply Teacher",
    description:
      "Join our team as a supply teacher to provide cover when needed. This is a flexible opportunity for experienced educators to support our Saturday school.",
  },
];

const trusteeVacancies = [
  {
    title: "Volunteer Trustee Board Member – Advocacy",
    description:
      "We are seeking a passionate and skilled individual to join our Board of Trustees as the Advocacy Lead. This role is ideal for someone who wants to contribute directly to Paiwand’s mission, promoting rights and wellbeing of refugees and migrants.",
    link: "#",
  },
  {
    title: "Volunteer Trustee Board Member – Housing",
    description:
      "We are recruiting a Trustee Board Member Housing to oversee Paiwand’s housing support initiatives, focusing on unaccompanied young people across the UK.",
    link: "#",
  },
  {
    title: "Volunteer Trustee Board Member – Immigration",
    description:
      "This is an opportunity to help shape Paiwand’s immigration support services and governance, with a focus on compliance and best practices.",
    link: "#",
  },
  {
    title: "Volunteer Trustee Board Member – Treasurer",
    description:
      "We need a committed Treasurer with finance or accounting experience to guide Paiwand’s financial sustainability and support its mission.",
    link: "#",
  },
  {
    title: "Volunteer Trustee Board Member – Media & Communications",
    description:
      "Enhance Paiwand’s public visibility, build an impactful digital presence, and lead on communications to engage supporters and donors.",
    link: "#",
  },
  {
    title: "Volunteer Trustee Board Member – Youth Services",
    description:
      "Support the strategic leadership and development of youth programmes, making a real impact in the lives of young refugees and asylum seekers.",
    link: "#",
  },
];

export default function CombinedVolunteerVacancies() {
  return (
    <>
      <HeroBanner
        heading="Work With Us"
        paragraph="At Paiwand, our staff and volunteers are at the heart of everything we do. Whether you’re helping with accommodation, education, or advocacy, your role can change lives. Discover opportunities to join our dedicated team."
        button="See Open Roles"
        link="#list"
      />

      <section className="bg-gradient-to-b from-gray-100 to-white pb-25">
        <div className="max-w-7xl mx-auto px-6 pt-15 space-y-20">

          <section className="space-y-20 min-h-[50vh] ">
           



            {/* Hero Images */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {vacancies.map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-transform transform hover:scale-105"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={400}
                    height={300}
                    className="w-full h-56 object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Intro Text */}
            <p className="text-lg lg:text-xl text-gray-700 leading-relaxed max-w-4xl mx-auto text-center">
              Join our mission to show solidarity and support for refugees, asylum seekers, and migrants in the UK. More than 2,000 people a year rely on our community organisation in London. Whether you want to donate or volunteer, your help makes a huge difference.
            </p>
          </section>

          {/* Paid Vacancies Accordion */}
          <div className="space-y-10">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 text-left">
              Paid Vacancies
            </h3>
            <Accordion type="single" collapsible className="space-y-5 max-w-7xl mx-auto" defaultValue="paid-0">
              {paidVacancies.map((job, i) => (
                <AccordionItem
                  key={i}
                  value={`paid-${i}`}
                  className="rounded-2xl bg-[#f9fbff] shadow-sm overflow-hidden"
                >
                  <AccordionTrigger className="grid grid-cols-[auto_1fr_auto] items-center gap-4 px-6 py-4 text-lg font-semibold text-gray-800 min-h-[64px] hover:bg-indigo-50 transition">
                    <span className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white flex-shrink-0">
                      <BookOpen size={20} />
                    </span>
                    <span className="text-left leading-tight">{job.title}</span>
                  </AccordionTrigger>
                  <AccordionContent className="pl-20 pr-6 pb-6 text-gray-600 leading-relaxed">
                    {job.description}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Volunteer Images */}
          <div className="space-y-10 pt-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 text-left">
              Volunteer Vacancies
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {volunteerImages.map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-transform transform hover:scale-105"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={400}
                    height={300}
                    className="w-full h-56 object-cover"
                  />
                </div>
              ))}
            </div>
            <p className="text-lg lg:text-xl text-gray-700 leading-relaxed max-w-4xl mx-auto text-center">
              We have around 100 community volunteers who help us deliver our services. Flexible roles are available depending on your skills and availability, including hybrid options.
            </p>
          </div>

          {/* Volunteer Roles Accordion */}
          <div className="space-y-10 pt-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-left text-gray-900 mb-12">
              Volunteer Roles
            </h2>
            <Accordion type="single" collapsible className="space-y-5 max-w-7xl mx-auto" defaultValue="role-0">
              {volunteerRoles.map((role, i) => {
                const Icon = role.icon;
                return (
                  <AccordionItem key={i} value={`role-${i}`} className="rounded-2xl bg-[#f9fbff] shadow-sm overflow-hidden">
                    <AccordionTrigger className="grid grid-cols-[auto_1fr_auto] items-center gap-4 px-6 py-4 text-lg font-semibold text-gray-800 min-h-[64px] hover:bg-indigo-50 transition">
                      <span className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white flex-shrink-0">
                        <Icon size={20} />
                      </span>
                      <span className="text-left leading-tight">{role.title}</span>
                    </AccordionTrigger>
                    <AccordionContent className="pl-20 pr-6 pb-6 text-gray-600 leading-relaxed space-y-4">
                      <p>{role.content}</p>
                      <Button asChild className="mt-2">
                        <a href={role.apply} target="_blank" rel="noopener noreferrer">
                          Apply Now
                        </a>
                      </Button>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>

          {/* Trustee Roles */}
          <div id="list" className="space-y-10 pt-20">
            <h3 className="text-4xl lg:text-5xl font-bold text-gray-900 text-left mb-15">
              Trustee & Specialist Volunteer Roles
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {trusteeVacancies.map((role, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition p-6 flex flex-col justify-between"
                >
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">
                      {role.title}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">{role.description}</p>
                  </div>
                  <Button
                    asChild
                    className="mt-4 w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <a href={role.link} target="_blank" rel="noopener noreferrer">
                      Apply on Indeed
                    </a>
                  </Button>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}