// app/immigration-services/page.tsx
"use client";

import { Phone, Mail, CheckCircle } from "lucide-react";

export default function ImmigrationServices() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-700 to-blue-600 text-white py-16">
        <div className="container mx-auto px-6 lg:px-12 lg:text-center">
          <h1 className="text-5xl font-extrabold mb-6">
            Immigration Advice and Services in North West London
          </h1>
          <p className="text-lg max-w-5xl mx-auto leading-relaxed">
            Consult our expert advisors about a range of immigration services,
            from EEA applications to travel documents and visas. Based in
            Edgware, London, our Immigration Advice Programme is designed to
            help you resolve common challenges faced by refugees, migrants, and
            asylum seekers in the UK. Fully regulated by the Office of
            Immigration Services Commissioner (OISC), our services are available
            to clients from all ethnic backgrounds.{" "}
            <a
              href="#contact"
              className="text-yellow-300 font-semibold hover:underline"
            >
              Get in touch
            </a>{" "}
            today to discuss your needs.
          </p>
        </div>
      </section>

      {/* Comprehensive Services */}
      <section className="container mx-auto px-6 lg:px-12 py-16">
        <h2 className="text-3xl font-bold text-blue-700 mb-6">
          Comprehensive Services
        </h2>
        <p className="text-lg leading-relaxed mb-6">
          We run an inclusive and diverse policy in terms of our client base. We
          can cater for the immigration needs of migrants from different ethnic
          backgrounds. Please feel free to contact us if you require regulated
          services relating to any of the following immigration issues:
        </p>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            "Brent Council",
            "Harrow Council",
            "Body and Soul",
            "City Legal Services",
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition"
            >
              <CheckCircle className="text-green-500 w-6 h-6" />
              <span className="font-medium">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Local Organisation & Contact Info */}
      <section className="bg-white border-t border-gray-200 py-16">
        <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12">
          {/* Local Organisation */}
          <div>
            <h2 className="text-3xl font-bold text-blue-700 mb-6">
              A Local Organisation
            </h2>
            <p className="text-lg leading-relaxed mb-4">
              As a non-profit immigration service provider, we offer services in
              both our office and local outreach centres. We also hold a monthly
              outreach session at Harlesden Library. Taking the satisfaction of
              our clients very seriously, our accredited advisers and volunteers
              are very friendly and professional. We also work in association
              with{" "}
              <a
                href="#"
                className="text-blue-600 font-medium hover:underline"
              >
                different public institutions, charities, and private
                practitioners
              </a>
              .
            </p>
          </div>

          {/* Contact + Regulatory Info */}
          <div id="contact" className="space-y-10">
            {/* Contact */}
            <div>
              <h2 className="text-2xl font-bold text-blue-700 mb-4">
                Contact Us
              </h2>
              <ul className="space-y-3 text-lg">
                <li className="flex items-center gap-3">
                  <Phone className="text-blue-600 w-5 h-5" /> 0208 905 8770
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="text-blue-600 w-5 h-5" /> 07538 573820
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="text-blue-600 w-5 h-5" />{" "}
                  <a
                    href="mailto:immigration@paiwand.com"
                    className="hover:underline"
                  >
                    immigration@paiwand.com
                  </a>
                </li>
              </ul>
            </div>

            {/* Regulatory Info */}
            <div>
              <h2 className="text-2xl font-bold text-blue-700 mb-4">
                Regulatory and Association Information
              </h2>
              <p className="text-lg leading-relaxed">
                Ensuring that all services are delivered to Office of
                Immigration Services Commissioner standards, we are a fully
                regulated organisation. All our advisers are accredited by the
                OISC and our OISC number is <b>N2010000017</b>. Furthermore, we
                are also a member of Immigration Law Practitioners’ Association
                (ILPA).
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
