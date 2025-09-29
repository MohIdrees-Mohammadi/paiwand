"use client"

import Image from 'next/image';
import { useState } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic (e.g., send to API or email)
    alert('Form submitted!');
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      message: '',
    });
  };

  return (
    <div className="max-w-screen-xl mx-auto p-6">
      <header className="text-center my-10">
        <h1 className="text-4xl font-semibold text-blue-600">Client Testimonials</h1>
      </header>

      <section>
        <h2 className="text-2xl font-bold text-gray-700">Mental Health Clients' Testimonials</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Testimonial
            quote="I had some problem and still have them but in lesser extent. When I contacted the head of the Mental Health department, he arranged counselling for me with a mental health counsellor and an interpreter because I cannot speak English. I attended counselling for 3 and half months, more than 12 weeks, the knowledge and skills which I gained and implemented, helped me to feel better than the past and stopped me from harming myself. I used their all advices and will implemented them in future as well. I would like to thank all Paiwand staff."
            name="Client 1"
            role="Mental Health Client"
          />
          <Testimonial
            quote="I really enjoyed the atmosphere created in the psychoeducational group. I liked that we were able to discuss, but that it was not forced, and I enjoyed the exercises which were really enlightening but again didn’t put anyone in the spotlight. I also appreciated the openness of the session – given the topic it was important that we heard the real stories and experiences as it made it less theoretical and much more real. Content was good, and I liked the use of activities."
            name="Client 2"
            role="Mental Health Client"
          />
          <Testimonial
            quote="I have come a long way. I never thought that my life would change, and now I have hope and I feel optimistic about life for my family. I look forward to the day when I can guide and support others who may be in need of help."
            name="Client 3"
            role="Mental Health Client"
          />
          <Testimonial
            quote="Thank you very much for your counselling and thank you very much for your help, and thank you for checking on me all the time because I feel better. Sometimes when I talk I feel better inside my mind. My headaches get relieved when I talk. My counsellor asked me the correct questions, the level of counselling was very good. Thank you Paiwand for helping people like me."
            name="Client 4"
            role="Mental Health Client"
          />
          <Testimonial
            quote="I’m happy with my life. I’m no longer angry with myself for feeling and thinking the way I did. I no longer blame myself – I started to accept it."
            name="Client 5"
            role="Mental Health Client"
          />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-gray-700">Immigration Advice Clients' Testimonials</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Testimonial
            quote="Paiwand's advice and help was so excellent. Thanks!"
            name="Client 6"
            role="Immigration Advice Client"
          />
          <Testimonial
            quote="I really appreciate Mr Tokhi's great support regarding my citizenship application. He helped me through the whole process. Thank you so much."
            name="Client 7"
            role="Immigration Advice Client"
          />
          <Testimonial
            quote="I'm so happy for Paiwand. They are good people, and they've helped me so much. Thanks!"
            name="Client 8"
            role="Immigration Advice Client"
          />
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-gray-700 text-center mb-6">Share your experience with us!</h2>
        <form onSubmit={handleSubmit} className="bg-blue-100 p-6 rounded-lg shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="firstName" className="block text-gray-700">First name*</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                className="mt-1 w-full p-2 border border-gray-300 rounded-md"
                placeholder="Your first name"
              />
            </div>
            <div>
              <label htmlFor="lastName" className="block text-gray-700">Last name*</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                className="mt-1 w-full p-2 border border-gray-300 rounded-md"
                placeholder="Your last name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-700">E-mail*</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="mt-1 w-full p-2 border border-gray-300 rounded-md"
                placeholder="Your e-mail address"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-gray-700">Phone*</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="mt-1 w-full p-2 border border-gray-300 rounded-md"
                placeholder="Your phone number"
              />
            </div>
            <div className="col-span-2">
              <label htmlFor="message" className="block text-gray-700">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                className="mt-1 w-full p-2 border border-gray-300 rounded-md"
                placeholder="Enter your message"
                rows="5"
              />
            </div>
          </div>
          <button
            type="submit"
            className="mt-6 w-full py-3 bg-blue-500 text-white rounded-md shadow-md hover:bg-blue-600 transition duration-300"
          >
            Submit
          </button>
        </form>
      </section>
    </div>
  );
}

const Testimonial = ({ quote, name, role }) => {
  return (
    <div className="bg-white shadow-lg p-6 rounded-lg border-l-4 border-blue-500">
      <blockquote className="text-gray-600 italic mb-4">"{quote}"</blockquote>
      <div className="flex items-center">
        <div className="bg-blue-500 rounded-full h-12 w-12 flex items-center justify-center text-white font-bold">
          {name.split(' ').map(n => n[0]).join('')}
        </div>
        <div className="ml-4">
          <p className="font-semibold text-gray-800">{name}</p>
          <p className="text-gray-500 text-sm">{role}</p>
        </div>
      </div>
    </div>
  );
};
