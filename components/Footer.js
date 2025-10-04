import { Facebook, Instagram, Linkedin } from "lucide-react";
import Link from "next/link";

// Custom X (Twitter rebrand) Icon
const XIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 24 24"
    {...props}
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26L22.5 21.75h-6.594l-5.17-6.759-5.915 6.759H1.5l7.73-8.828L1.855 2.25H8.61l4.713 6.231 4.921-6.231zM17.1 19.977h1.833L7.002 4.126H5.05l12.05 15.851z" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 ">
      <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {/* Logo & Info */}
        <div>
          <div className="flex items-center space-x-3 mb-4">
            <img src="/Paiwand-Footer-Logo.png" alt="Logo" className="w-60" />
          </div>
          <p className="text-sm mb-4">
            Proudly Supporting Refugees in North West London as a member of the
            Immigration Law Practitioners&apos; Association (ILPA).
          </p>
          <p className="text-sm">
            Charity Number: <span className="font-semibold">1139972</span>
          </p>
          <p className="text-sm">
            Companies House: <span className="font-semibold">6632483</span>
          </p>
          <p className="text-sm">
            ICO Registration: <span className="font-semibold">ZB338429</span>
          </p>
          <p className="text-sm">
            OISC Registration: <span className="font-semibold">N201000017</span>
          </p>
        </div>

        {/* Business Hours */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Business Hours
          </h3>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between">
              <span>Monday</span> <span>10:00 AM - 05:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Tuesday</span> <span>10:00 AM - 05:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Wednesday</span> <span>10:00 AM - 05:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Thursday</span> <span>10:00 AM - 05:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Friday</span> <span>10:00 AM - 05:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Saturday</span> <span>Closed</span>
            </li>
            <li className="flex justify-between">
              <span>Sunday</span> <span>Closed</span>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/work" className="hover:text-blue-400">
                Support Our Work
              </Link>
            </li>
            <li>
              <Link href="/newsletter" className="hover:text-blue-400">
                Newsletter
              </Link>
            </li>
            <li>
              <Link href="/info" className="hover:text-blue-400">
                Useful Information
              </Link>
            </li>
            <li>
              <Link href="/testimonials" className="hover:text-blue-400">
                Read Testimonials
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-blue-400">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Address & Social */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Address</h3>
          <p className="text-sm leading-relaxed mb-6">
            11 High Street, <br />
            Edgware, <br />
            London, <br />
            HA8 7EE
          </p>

          {/* Social Icons */}
          <div className="flex space-x-4">
            <Link
              href="#"
              className="p-2 rounded-full bg-gray-800 hover:bg-blue-600 transition"
            >
              <Facebook className="w-5 h-5 text-white" />
            </Link>
            <Link
              href="#"
              className="p-2 rounded-full bg-gray-800 hover:bg-pink-500 transition"
            >
              <Instagram className="w-5 h-5 text-white" />
            </Link>
            <Link
              href="#"
              className="p-2 rounded-full bg-gray-800 hover:bg-black transition"
            >
              <XIcon className="w-5 h-5 text-white" />
            </Link>
            <Link
              href="#"
              className="p-2 rounded-full bg-gray-800 hover:bg-blue-700 transition"
            >
              <Linkedin className="w-5 h-5 text-white" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Paiwand. All rights reserved.
      </div>
    </footer>
  );
}
