"use client";
import { useState } from "react";
import { Users, UserCheck, Home, Heart, User } from "lucide-react";
import HeroBanner from "@/components/HeroBanner";

const services = [
  { title: "Advocacy", icon: <UserCheck size={28} />, contact: "Asya Tawqeer\n0787894237", email: "advocacy@paiwand.com" },
  { title: "Counselling & Mental Health", icon: <Heart size={28} />, contact: "Rania Akbari-Noor\n0743278244", email: "ramia.akbari@paiwand.com" },
  { title: "Immigration Services", icon: <Users size={28} />, contact: "Mansoor Kamranzi\n07427441358", email: "immigration@paiwand.com" },
  { title: "Accommodation Services", icon: <Home size={28} />, contact: "Zubair Yousfi\n0753587320", email: "accommodation@paiwand.com" },
  { title: "Youth Clubs & Activities", icon: <Users size={28} />, contact: "Marwa Saadat\n07364609572", email: "youth@paiwand.com" },
  { title: "Youth Education Services", icon: <User size={28} />, contact: "Masouma Mojaddedi\n07364612640", email: "education@paiwand.com" },
];

const initialState = {
  name: "", email: "", phone: "", message: "",
  referralDetails: { organizationName: "", referredPerson: "", referralPhone: "", referralEmail: "", referralDate: "" },
  clientInfo: { clientName: "", clientPhone: "", clientEmail: "", clientDob: "", clientPostcode: "", clientLanguage: "", borough: "", permission: "", description: "", relatedProjects: [] },
};

export default function ContactPage() {
  const [formData, setFormData] = useState(initialState);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleReferralChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, referralDetails: { ...prev.referralDetails, [name]: value } }));
  };
  const handleClientInfoChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      let updatedProjects = [...formData.clientInfo.relatedProjects];
      if (checked) updatedProjects.push(value);
      else updatedProjects = updatedProjects.filter((p) => p !== value);
      setFormData((prev) => ({ ...prev, clientInfo: { ...prev.clientInfo, relatedProjects: updatedProjects } }));
    } else if (type === "radio") {
      setFormData((prev) => ({ ...prev, clientInfo: { ...prev.clientInfo, permission: value } }));
    } else {
      setFormData((prev) => ({ ...prev, clientInfo: { ...prev.clientInfo, [name]: value } }));
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data", formData);
    alert("Form submitted!");
  };

  return (
    <>
    <div className="font-sans text-gray-800 bg-gradient-to-b from-gray-100 to-white">
      {/* Hero Section */}
      <HeroBanner heading={"Contact Us & Referrals"} paragraph={"Reach out for support or refer someone to our services. We're here to help and guide you every step of the way."} button={"Get in Touch"} link={"#contactForm"} />

      {/* Services Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 space-y-12 ">
        <h2 className="text-3xl font-bold text-left text-gray-800 mb-8">Our Services</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, icon, contact, email }, i) => (
            <div
              key={i}
              className="bg-gradient-to-r from-grya-50 to-gray-100 rounded-2xl  hover:shadow-sm transition p-8 flex flex-col items-center text-center cursor-pointer"
            >
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-b  from-blue-600 to-blue-500 text-white mb-4">
                {icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
              <p className="text-gray-600 whitespace-pre-line mb-2">{contact}</p>
              <a href={`mailto:${email}`} className="text-blue-600 font-medium underline">{email}</a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form */}
      <section id="contactForm" className=" py-16">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <h2 className="text-3xl font-bold text-left text-gray-900 mb-5">Get In Touch</h2>

          <form onSubmit={handleSubmit} className="bg-white border border-white transition duration-300 ease-in hover:border hover:border-blue-200 rounded-2xl  p-10 space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              {["name", "email", "phone"].map((field) => (
                <div key={field} className="relative">
                  <input
                    type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
                    name={field}
                    value={formData[field]}
                    onChange={handleInputChange}
                    required
                    className="peer placeholder-transparent rounded-lg px-4 pt-5 pb-3 border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500 transition"
                    placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                  />
                  <label className="absolute left-4 top-3 text-gray-400 text-sm transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-blue-600 peer-focus:text-sm">
                    {field.charAt(0).toUpperCase() + field.slice(1)}*
                  </label>
                </div>
              ))}
            </div>

            <div className="relative">
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={5}
                required
                className="peer placeholder-transparent rounded-lg px-4 pt-5 pb-3 border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500 transition"
                placeholder="Message / Enquiry"
              />
              <label className="absolute left-4 top-3 text-gray-400 text-sm transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-blue-600 peer-focus:text-sm">
                Message / Enquiry*
              </label>
            </div>

            <div className="flex items-center gap-3">
              <input type="checkbox" id="subscribe" name="subscribe" className="w-5 h-5 accent-blue-500" />
              <label htmlFor="subscribe" className="text-gray-600">Subscribe to newsletter</label>
            </div>

            <div className="flex justify-center">
              <button
              type="submit"
              className="w-full lg:w-[300px] py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-700 transition shadow-lg"
            >
              Send Message
            </button>
            </div>
          </form>

          {/* Referral Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-white transition duration-300 ease-in hover:border hover:border-blue-200  p-10 space-y-6">
            <h3 className="text-2xl font-semibold text-gray-700 mb-4 text-center">Referral Details</h3>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                { name: "organizationName", placeholder: "Referral Organisation*" },
                { name: "referredPerson", placeholder: "Referred Person*" },
                { name: "referralPhone", placeholder: "Phone*" },
                { name: "referralEmail", placeholder: "Email*" },
                { name: "referralDate", placeholder: "Referral Date*", type: "date" },
              ].map(({ name, placeholder, type }) => (
                <input
                  key={name}
                  type={type || "text"}
                  name={name}
                  value={formData.referralDetails[name]}
                  onChange={handleReferralChange}
                  placeholder={placeholder}
                  required
                  className="rounded-lg px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-500 w-full  transition"
                />
              ))}
            </div>
            <div className="flex justify-center">
              <button
              type="submit"
              className="w-full lg:w-[300px] py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-700 transition shadow-lg"
            >
              Submit Referral
            </button>
            </div>
          </form>
        </div>
      </section>

      
    </div>
    {/* Urgent Contact */}
      <section className=" mx-auto">
        <div className="bg-gradient-to-l from-blue-900 to-blue-700 py-12 text-center">
          <p className="text-2xl font-semibold text-gray-50">
            Urgent? Call us now: <a href="tel:02089058770" className="underline text-blue-100 transition duration-200 ease-in hover:text-blue-300">02089058770</a> or <a href="tel:07919211919" className="underline text-blue-100  transition duration-200 ease-in hover:text-blue-300">07919211919</a>
          </p>
        </div>
      </section>
    </>
  );
}
