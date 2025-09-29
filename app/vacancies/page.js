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
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Vacancies Header */}
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
          Vacancies
        </h2>

        {/* Hero Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {vacancies.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition"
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
        <p className="text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto text-center mb-20">
          Join our mission to show solidarity and support for refugees, asylum seekers, and migrants in the UK. More than 2,000 people a year rely on our community organisation in London. Whether you want to donate or volunteer, your help makes a huge difference.
        </p>

        {/* Paid Vacancies */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Paid Vacancies
          </h3>
          <Accordion type="single" collapsible className="space-y-4 max-w-4xl mx-auto">
            {paidVacancies.map((job, i) => (
              <AccordionItem
                key={i}
                value={`paid-${i}`}
                className="border rounded-xl shadow-sm"
              >
                <AccordionTrigger className="text-lg font-semibold text-blue-800 px-4 py-3 hover:bg-blue-50 rounded-t-xl">
                  {job.title}
                </AccordionTrigger>
                <AccordionContent className="bg-white px-6 py-5 text-gray-700 rounded-b-xl">
                  {job.description}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Volunteer Images */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Volunteer Vacancies
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {volunteerImages.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition"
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
          <p className="text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto text-center mb-10">
            We have around 100 community volunteers who help us deliver our services. Flexible roles are available depending on your skills and availability, including hybrid options.
          </p>
        </div>

        {/* Volunteer Roles Accordion */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-blue-700 mb-10">
            Volunteer Roles
          </h2>
          <Accordion type="single" collapsible className="space-y-4 max-w-4xl mx-auto">
            {volunteerRoles.map((role, i) => {
              const Icon = role.icon;
              return (
                <AccordionItem key={i} value={`role-${i}`} className="border rounded-xl shadow-sm">
                  <AccordionTrigger className="text-lg font-semibold text-blue-800 px-4 py-3 hover:bg-blue-50 rounded-t-xl">
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5 text-blue-600" />
                      {role.title}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="bg-white px-6 py-5 text-gray-700 rounded-b-xl">
                    <p className="mb-4 leading-relaxed">{role.content}</p>
                    <Button asChild>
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
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-10 text-center">
            Trustee & Specialist Volunteer Roles
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trusteeVacancies.map((role, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-6 flex flex-col justify-between"
              >
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">
                    {role.title}
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    {role.description}
                  </p>
                </div>
                <Button
                  asChild
                  className="mt-auto w-fit bg-blue-600 hover:bg-blue-700 text-white"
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
  );
}
