"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin } from "lucide-react";

export default function page() {
  // form state
  const [referralType, setReferralType] = useState(undefined);
  const [form, setForm] = useState({
    name: "",
    dob: "",
    address: "",
    email: "",
    phone: "",
    languages: "",
    reasons: "",
  });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(null);

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function validate() {
    const err = {};
    if (!referralType) err.referralType = "Please select a referral type.";
    if (!form.name.trim()) err.name = "Name is required.";
    if (!form.dob) err.dob = "Date of birth is required.";
    if (!form.email.trim()) err.email = "Email is required.";
    if (!form.reasons.trim()) err.reasons = "Please add reasons for referral.";
    if (!consent) err.consent = "Consent is required to submit the form.";
    setErrors(err);
    return Object.keys(err).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSuccess(null);
    if (!validate()) return;

    // TODO: replace with API call
    console.log("Submitting referral:", { referralType, ...form });
    setSuccess("Referral submitted — thank you. We'll be in touch.");
    setForm({ name: "", dob: "", address: "", email: "", phone: "", languages: "", reasons: "" });
    setReferralType(undefined);
    setConsent(false);
    setErrors({});
  }

  return (
    <main className="bg-gray-50 text-gray-800">
      {/* HERO */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16 px-6 text-center">
        <h1 className="text-3xl md:text-5xl font-bold max-w-4xl mx-auto">
          Culturally Sensitive Counselling Services in North West London
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg opacity-90">
          Supporting refugees, asylum seekers, and communities with therapeutic care,
          resilience building, and emotional support.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-200">Get in Touch</Button>
          <Button size="lg" variant="secondary" className="bg-yellow-400 hover:bg-yellow-500">Donate Now</Button>
        </div>
      </section>

      {/* WHY THERAPY */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Why Choose Therapy?</h2>
          <p className="mb-4 text-gray-700">
            Many people hesitate to see a therapist due to feelings of mistrust, shame, or embarrassment.
            But therapy can help with healing, building resilience, and developing new skills in life.
          </p>
          <p className="text-gray-700">
            We provide therapy in Dari, Farsi, Pashto, and English with a psycho-educational community
            to support clients emotionally and practically.
          </p>
          <div className="mt-6 p-4 border-l-4 border-blue-600 bg-blue-50 text-sm">
            <strong>Note:</strong> Currently, no Pashto-speaking counselors are available.
          </div>
        </div>
        <div className="flex justify-center">
          <Image
            src="/hejab girl.jpg"
            alt="Counselling"
            width={400}
            height={400}
            className="rounded-2xl shadow-md object-cover"
          />
        </div>
      </section>

      {/* REFERRAL FORM - uses native <select> dropdown */}
      <section className="bg-white py-16 px-6">
        <h2 className="text-2xl font-semibold text-center mb-8">Referral Form</h2>

        <form onSubmit={handleSubmit} className="max-w-6xl mx-auto bg-white shadow-md rounded-2xl p-6 md:p-10 space-y-6">
          {/* Dropdown (native select) */}
          <div>
            <Label htmlFor="referralType">Referral type *</Label>
            <div className="mt-2">
              <select
                id="referralType"
                name="referralType"
                value={referralType ?? ""}
                onChange={(e) => {
                  const v = e.target.value;
                  setReferralType(v === "" ? undefined : v);
                  setErrors(prev => ({ ...prev, referralType: "" }));
                }}
                className="block w-full rounded-md border border-gray-300 px-3 py-2 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select referral type</option>
                <option value="self">Self-referral</option>
                <option value="professional">Professional referral</option>
                <option value="other">Other</option>
              </select>
            </div>
            {errors.referralType && <p className="text-red-600 text-sm mt-1">{errors.referralType}</p>}
          </div>

          {/* Name + DOB */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Name *</Label>
              <Input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Full name" />
              {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
            </div>
            <div>
              <Label htmlFor="dob">Date of Birth *</Label>
              <Input id="dob" name="dob" type="date" value={form.dob} onChange={handleChange} />
              {errors.dob && <p className="text-red-600 text-sm mt-1">{errors.dob}</p>}
            </div>
          </div>

          {/* Address */}
          <div>
            <Label htmlFor="address">Address</Label>
            <Input id="address" name="address" value={form.address} onChange={handleChange} placeholder="Address" />
          </div>

          {/* Email + Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="email">Email *</Label>
              <Input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="email@example.com" />
              {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" name="phone" value={form.phone} onChange={handleChange} placeholder="Mobile or landline" />
            </div>
          </div>

          <div>
            <Label htmlFor="languages">Languages spoken</Label>
            <Input id="languages" name="languages" value={form.languages} onChange={handleChange} placeholder="e.g. Dari, English" />
          </div>

          <div>
            <Label htmlFor="reasons">Reasons for referral *</Label>
            <Textarea id="reasons" name="reasons" value={form.reasons} onChange={handleChange} placeholder="Brief explanation..." rows={5} />
            {errors.reasons && <p className="text-red-600 text-sm mt-1">{errors.reasons}</p>}
          </div>

          {/* Consent */}
          <div className="flex items-start gap-3">
            <input
              id="consent"
              type="checkbox"
              className="mt-1"
              checked={consent}
              onChange={(e) => { setConsent(e.target.checked); setErrors(prev => ({ ...prev, consent: "" })); }}
            />
            <label htmlFor="consent" className="text-sm text-gray-700">
              By filling out this form I give explicit consent to be contacted regarding this referral.
            </label>
          </div>
          {errors.consent && <p className="text-red-600 text-sm mt-1">{errors.consent}</p>}

          <div className="flex items-center gap-3">
            <Button type="submit">Send Referral</Button>
            <Button type="button" variant="ghost" onClick={() => { setForm({ name: "", dob: "", address: "", email: "", phone: "", languages: "", reasons: "" }); setReferralType(undefined); setConsent(false); setErrors({}); setSuccess(null); }}>
              Reset
            </Button>
          </div>

          {success && <p className="text-green-700 text-sm mt-2">{success}</p>}
        </form>
      </section>

      {/* SUPPORT HUBS */}
      <section className="py-16 px-6 bg-gray-100">
        <h2 className="text-2xl font-semibold text-center mb-12">Our Support Hubs</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[
            {
              place: "Paiwand (Afghan Association)",
              address: "Ground Floor, 11 High Street, Edgware, HA8 7EE",
              time: "Monday – Thursday, 10 a.m. till 5 p.m.",
            },
            {
              place: "Harrow College",
              address: "Lowlands Road, Harrow on the Hill, HA1 3AQ",
              time: "Monday – Thursday, 10 a.m. till 5 p.m.",
            },
            {
              place: "Edgware Primary School",
              address: "Heming Rd, Edgware HA8 0QJ",
              time: "Collaboration with schools & colleges around Harrow",
            },
          ].map((hub, i) => (
            <Card key={i} className="p-4">
              <CardContent>
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-blue-600" /> {hub.place}
                </h3>
                <p className="mt-2 text-gray-600">{hub.address}</p>
                <p className="mt-1 text-sm text-gray-500">{hub.time}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-700 text-white py-16 px-6 text-center">
        <h2 className="text-3xl font-semibold">Taking Care of Mental Health</h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg opacity-90">
          We provide sensitive counselling and therapeutic services, tailored to your cultural and
          linguistic needs.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-200">Discuss Your Needs</Button>
          <Button size="lg" className="bg-yellow-400 hover:bg-yellow-500">Donate Now</Button>
        </div>
      </section>
    </main>
  );
}
