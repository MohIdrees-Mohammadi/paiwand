"use client"

import { useState } from "react";
import { User } from "lucide-react";
import HeroBanner from "@/components/HeroBanner";

export default function Home() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted!");
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  const testimonials = [
    {
      quote:
        "I had some problem and still have them but in lesser extent. When I contacted the head of the Mental Health department, he arranged counselling for me with a mental health counsellor and an interpreter because I cannot speak English. I attended counselling for 3 and half months, more than 12 weeks, the knowledge and skills which I gained and implemented, helped me to feel better than the past and stopped me from harming myself. I used their all advices and will implemented them in future as well. I would like to thank all Paiwand staff.",
      name: "Client 1",
      role: "Mental Health Client",
    },
    {
      quote:
        "I really enjoyed the atmosphere created in the psychoeducational group. I liked that we were able to discuss, but that it was not forced, and I enjoyed the exercises which were really enlightening but again didn’t put anyone in the spotlight. I also appreciated the openness of the session – given the topic it was important that we heard the real stories and experiences as it made it less theoretical and much more real. Content was good, and I liked the use of activities.",
      name: "Client 2",
      role: "Mental Health Client",
    },
    {
      quote:
        "I have come a long way. I never thought that my life would change, and now I have hope and I feel optimistic about life for my family. I look forward to the day when I can guide and support others who may be in need of help.",
      name: "Client 3",
      role: "Mental Health Client",
    },
    {
      quote:
        "Thank you very much for your counselling and thank you very much for your help, and thank you for checking on me all the time because I feel better. Sometimes when I talk I feel better inside my mind. My headaches get relieved when I talk. My counsellor asked me the correct questions, the level of counselling was very good. Thank you Paiwand for helping people like me.",
      name: "Client 4",
      role: "Mental Health Client",
    },
    {
      quote:
        "I’m happy with my life. I’m no longer angry with myself for feeling and thinking the way I did. I no longer blame myself – I started to accept it.",
      name: "Client 5",
      role: "Mental Health Client",
    },
    {
      quote: "Paiwand's advice and help was so excellent. Thanks!",
      name: "Client 6",
      role: "Immigration Advice Client",
    },
    {
      quote:
        "I really appreciate Mr Tokhi's great support regarding my citizenship application. He helped me through the whole process. Thank you so much.",
      name: "Client 7",
      role: "Immigration Advice Client",
    },
    {
      quote: "I'm so happy for Paiwand. They are good people, and they've helped me so much. Thanks!",
      name: "Client 8",
      role: "Immigration Advice Client",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-gray-100 to-white">
      <HeroBanner heading={"Client Testimonials"} paragraph={"Hear what our clients have to say about our services."} button={"Share your experience"} link={"#yourExperience"} />
      <div className="max-w-7xl  mx-auto px-6 py-20 space-y-32">
        {/* Testimonials Grid */}
        <section>
        <div className="bg-blue-200 py-2 border-l-8 border-blue-700 my-5 rounded-tr-md rounded-br-md">
            <h2 className="text-4xl font-bold pl-2 text-left text-gray-900 ">
              Our Clients
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {testimonials.map((t, idx) => (
              <Testimonial key={idx} quote={t.quote} name={t.name} role={t.role} />
            ))}
          </div>
        </section>

        {/* Contact Form */}
        <section id="yourExperience" className="max-w-7xl mx-auto py-10 ">
          <div className="bg-blue-200 mb-5 py-2 border-l-8 border-blue-700 rounded-tr-md rounded-br-md">
            <h2 className="text-4xl font-bold pl-2 text-left text-gray-900 ">
              Share your experience with us!
            </h2>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white p-10 rounded space-y-6  "
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                label="First Name*"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Your first name"
              />
              <InputField
                label="Last Name*"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Your last name"
              />
              <InputField
                label="Email*"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your email address"
              />
              <InputField
                label="Phone*"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Your phone number"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Message*</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                className="w-full p-5 border border-gray-300 rounded-3xl bg-gray-50/2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition text-gray-700 placeholder-gray-400 text-lg"
                placeholder="Tell us about your experience..."
              />
            </div>
            <div className="flex justify-center">
              <button className="w-full lg:w-[300px]  py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-3xl shadow-sm cursor-pointer hover:shadow-mds transition duration-300 text-lg">
                Submit
              </button>
            </div>
          </form>
        </section>


      </div>
    </div>
  );
}

// Testimonial Component
const Testimonial = ({ quote, name, role }) => {
  return (
    <div className="rounded-2xl p-6 shadow-sm hover:shadow-md transition transform hover:-translate-y-1 hover:scale-105 flex flex-col h-full">
      <blockquote className="text-gray-700 italic mb-6 text-lg flex-grow">“{quote}”</blockquote>

      {/* Profile block fixed at bottom */}
      <div className="flex items-center mt-auto pt-4 border-t border-gray-200">
        <div className="bg-blue-600 rounded-full h-14 w-14 flex items-center justify-center text-white shadow-md">
          <User className="h-7 w-7" />
        </div>
        <div className="ml-4">
          <p className="font-semibold text-gray-800 text-lg">{name}</p>
          <p className="text-gray-500 text-sm">{role}</p>
        </div>
      </div>
    </div>
  );
};

// Reusable Input Component
const InputField = ({ label, name, value, onChange, placeholder, type = "text" }) => (
  <div>
    <label className="block text-gray-700 font-medium mb-2">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required
      className="w-full p-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
    />
  </div>
);
