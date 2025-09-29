"use client"
import { useState } from "react";
import {
  Users,
  UserCheck,
  Home,
  Heart,
  User,
  Phone,
  Mail,
  CheckSquare,
} from "lucide-react";

const services = [
  {
    title: "Advocacy",
    icon: <UserCheck size={32} className="text-blue-600" />,
    contact: "Asya Tawqeer\n0787894237",
    email: "advocacy@paiwand.com",
  },
  {
    title: "Counselling & Mental Health",
    icon: <Heart size={32} className="text-blue-600" />,
    contact: "Rania Akbari-Noor\n0743278244",
    email: "ramia.akbari@paiwand.com",
  },
  {
    title: "Immigration Services",
    icon: <Users size={32} className="text-blue-600" />,
    contact: "Mansoor Kamranzi\n07427441358",
    email: "immigration@paiwand.com",
  },
  {
    title: "Accommodation Services",
    icon: <Home size={32} className="text-blue-600" />,
    contact: "Zubair Yousfi\n0753587320",
    email: "accommodation@paiwand.com",
  },
  {
    title: "Youth Clubs & Activities",
    icon: <Users size={32} className="text-blue-600" />,
    contact: "Marwa Saadat\n07364609572",
    email: "youth@paiwand.com",
  },
  {
    title: "Youth Education Services",
    icon: <User size={32} className="text-blue-600" />,
    contact: "Masouma Mojaddedi\n07364612640",
    email: "education@paiwand.com",
  },
];

const initialState = {
  name: "",
  email: "",
  phone: "",
  message: "",
  referralDetails: {
    organizationName: "",
    referredPerson: "",
    referralPhone: "",
    referralEmail: "",
    referralDate: "",
  },
  clientInfo: {
    clientName: "",
    clientPhone: "",
    clientEmail: "",
    clientDob: "",
    clientPostcode: "",
    clientLanguage: "",
    borough: "",
    permission: "",
    description: "",
    relatedProjects: [],
  },
};

export default function ContactPage() {
  const [formData, setFormData] = useState(initialState);

  // Input handlers
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleReferralChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      referralDetails: { ...prev.referralDetails, [name]: value },
    }));
  };

  const handleClientInfoChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      // handle checkboxes for related projects
      let updatedProjects = [...formData.clientInfo.relatedProjects];
      if (checked) {
        updatedProjects.push(value);
      } else {
        updatedProjects = updatedProjects.filter((p) => p !== value);
      }
      setFormData((prev) => ({
        ...prev,
        clientInfo: { ...prev.clientInfo, relatedProjects: updatedProjects },
      }));
    } else if (type === "radio") {
      setFormData((prev) => ({
        ...prev,
        clientInfo: { ...prev.clientInfo, permission: value },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        clientInfo: { ...prev.clientInfo, [name]: value },
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here (e.g., send to API)
    console.log("Form Data", formData);
    alert("Form submitted! Check console for data.");
  };

  return (
    <div className="container mx-auto p-6 font-sans">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold text-blue-700 mb-2">
          Contact Us & Referrals
        </h1>
        <p className="text-gray-700">
          Please contact us with any questions or comments. For referrals, click
          here. We look forward to hearing from you. Thank you!
        </p>
      </header>

      {/* Services Section */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
        {services.map(({ title, icon, contact, email }, i) => (
          <div
            key={i}
            className={`p-6 rounded shadow ${
              i % 2 === 1 ? "bg-blue-50" : "bg-gray-100"
            }`}
          >
            <div className="flex items-center mb-4 space-x-4">
              {icon}
              <h2 className="text-xl font-semibold text-blue-800">{title}</h2>
            </div>
            <p className="whitespace-pre-line text-gray-700 mb-1">{contact}</p>
            <a
              href={`mailto:${email}`}
              className="text-blue-600 underline break-all"
            >
              {email}
            </a>
          </div>
        ))}
      </div>

      {/* Get In Touch Form */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6 text-blue-700">Get In Touch</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            <input
              type="text"
              name="name"
              placeholder="Name*"
              value={formData.name}
              onChange={handleInputChange}
              className="border rounded px-3 py-2"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email*"
              value={formData.email}
              onChange={handleInputChange}
              className="border rounded px-3 py-2"
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number*"
              value={formData.phone}
              onChange={handleInputChange}
              className="border rounded px-3 py-2"
              required
            />
          </div>

          <textarea
            name="message"
            placeholder="Message / Enquiry*"
            rows={4}
            value={formData.message}
            onChange={handleInputChange}
            className="border rounded w-full px-3 py-2"
            required
          />

          <div>
            <input type="checkbox" id="subscribe" name="subscribe" />
            <label htmlFor="subscribe" className="ml-2 text-gray-700">
              Subscribe to newsletter
            </label>
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            SEND
          </button>
        </form>
      </section>

      {/* Referral Details Form */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6 text-blue-700">
          Referral Details
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Referral details */}
          <div className="grid gap-4 md:grid-cols-2">
            <input
              type="text"
              name="organizationName"
              placeholder="Name of the referral organisation*"
              value={formData.referralDetails.organizationName}
              onChange={handleReferralChange}
              className="border rounded px-3 py-2"
              required
            />
            <input
              type="text"
              name="referredPerson"
              placeholder="Name of the referred person/department*"
              value={formData.referralDetails.referredPerson}
              onChange={handleReferralChange}
              className="border rounded px-3 py-2"
              required
            />
            <input
              type="tel"
              name="referralPhone"
              placeholder="Phone Number*"
              value={formData.referralDetails.referralPhone}
              onChange={handleReferralChange}
              className="border rounded px-3 py-2"
              required
            />
            <input
              type="email"
              name="referralEmail"
              placeholder="Email*"
              value={formData.referralDetails.referralEmail}
              onChange={handleReferralChange}
              className="border rounded px-3 py-2"
              required
            />
            <input
              type="date"
              name="referralDate"
              placeholder="Date of referral received*"
              value={formData.referralDetails.referralDate}
              onChange={handleReferralChange}
              className="border rounded px-3 py-2 md:col-span-2"
              required
            />
          </div>

          {/* Client Info */}
          <div className="grid gap-4 md:grid-cols-3">
            <input
              type="text"
              name="clientName"
              placeholder="Client's name/abbreviation*"
              value={formData.clientInfo.clientName}
              onChange={handleClientInfoChange}
              className="border rounded px-3 py-2"
              required
            />
            <input
              type="tel"
              name="clientPhone"
              placeholder="Phone Number*"
              value={formData.clientInfo.clientPhone}
              onChange={handleClientInfoChange}
              className="border rounded px-3 py-2"
              required
            />
            <input
              type="email"
              name="clientEmail"
              placeholder="Email*"
              value={formData.clientInfo.clientEmail}
              onChange={handleClientInfoChange}
              className="border rounded px-3 py-2"
              required
            />
            <input
              type="date"
              name="clientDob"
              placeholder="Date of Birth*"
              value={formData.clientInfo.clientDob}
              onChange={handleClientInfoChange}
              className="border rounded px-3 py-2"
              required
            />
            <input
              type="text"
              name="clientPostcode"
              placeholder="Postcode*"
              value={formData.clientInfo.clientPostcode}
              onChange={handleClientInfoChange}
              className="border rounded px-3 py-2"
              required
            />
            <input
              type="text"
              name="clientLanguage"
              placeholder="Preferred Language*"
              value={formData.clientInfo.clientLanguage}
              onChange={handleClientInfoChange}
              className="border rounded px-3 py-2"
              required
            />
            <input
              type="text"
              name="borough"
              placeholder="Borough/Local Authority*"
              value={formData.clientInfo.borough}
              onChange={handleClientInfoChange}
              className="border rounded px-3 py-2"
              required
            />
          </div>

          {/* Permission Radio Buttons */}
          <div>
            <label className="block mb-2 font-semibold">
              Permission (Has the client given permission to be contacted?)
            </label>
            <label className="inline-flex items-center mr-6">
              <input
                type="radio"
                name="permission"
                value="Yes"
                checked={formData.clientInfo.permission === "Yes"}
                onChange={handleClientInfoChange}
                className="mr-2"
              />
              Yes
            </label>
            <label className="inline-flex items-center">
              <input
                type="radio"
                name="permission"
                value="No"
                checked={formData.clientInfo.permission === "No"}
                onChange={handleClientInfoChange}
                className="mr-2"
              />
              No
            </label>
          </div>

          {/* Description */}
          <textarea
            name="description"
            placeholder="Description of issue*"
            rows={4}
            value={formData.clientInfo.description}
            onChange={handleClientInfoChange}
            className="border rounded w-full px-3 py-2"
            required
          />

          {/* Related Projects */}
          <div>
            <label className="block mb-2 font-semibold">Related project*</label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {[
                "Community Advocacy",
                "Immigration Advice",
                "Mental Health Advocacy and counselling",
                "Semi Independent Accommodation",
                "Youth Activity Project",
                "Education Project",
              ].map((proj) => (
                <label
                  key={proj}
                  className="inline-flex items-center space-x-2"
                >
                  <input
                    type="checkbox"
                    value={proj}
                    checked={formData.clientInfo.relatedProjects.includes(proj)}
                    onChange={handleClientInfoChange}
                  />
                  <span>{proj}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            SEND
          </button>

          <p className="text-xs text-gray-500 mt-4">
            Please note that there is a £5 registration fee to access our
            services. Kindly inform clients of this and let us know if this may
            present any difficulties for any of them.
          </p>
        </form>
      </section>

      {/* Map & Urgent Contact */}
      <section className="my-12">
        <div className="flex justify-center mb-6">
          <iframe
            width="600"
            height="450"
            frameBorder="0"
            style={{ border: 0 }}
            src="https://www.openstreetmap.org/export/embed.html?bbox=-0.3073883056640625%2C51.57562329805756%2C-0.23802947998046875%2C51.60254635742569&layer=mapnik&marker=51.589084%2C-0.272758"
            allowFullScreen=""
            title="Office Map"
          ></iframe>
        </div>
        <div className="bg-blue-600 text-white text-center py-4 rounded">
          <p className="text-lg font-semibold">
            Something urgent? Call us now:{" "}
            <a href="tel:02089058770" className="underline">
              02089058770
            </a>{" "}
            or{" "}
            <a href="tel:07919211919" className="underline">
              07919211919
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
