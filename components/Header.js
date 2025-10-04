"use client";

import { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false); // mobile menu
  const [openDropdown, setOpenDropdown] = useState(null); // desktop dropdown
  const dropdownRef = useRef(null);
  const pathname = usePathname();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    {
      name: "Support Services",
      href: "/services",
      children: [
        { name: "Community Advocacy", href: "/categories/community-advocacy" },
        { name: "Immigration Advice", href: "/categories/immigration-advice" },
        { name: "Mental Health", href: "/categories/mental-health" },
        {
          name: "Semi-Independent Accommodation",
          href: "/categories/semi-independent-accommodation",
        },
        { name: "Youth Projects", href: "/categories/youth-projects" },
        { name: "Education Projects", href: "/categories/education-projects" },
        { name: "Our Stories", href: "/categories/our-stories" },
      ],
    },
    { name: "Vacancies", href: "/vacancies" },
    { name: "Success Stories", href: "/success" },
    { name: "Donate or Buy", href: "/donate" },
    { name: "Contact Us & Referrals", href: "/contact" },
    { name: "Insights", href: "/insights" },
    { name: "Useful Links", href: "/links" },
  ];

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md transition-all duration-300">
      <div className=" mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-20 py-3 sm:py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <img
            src="/Paiwand-Logo.png"
            alt="Paiwand Logo"
            className="w-32 sm:w-40 h-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6 text-gray-700 font-medium relative">
          {navItems.map((item) =>
            item.children ? (
              <div key={item.name} className="relative" ref={dropdownRef}>
                <button
                  className={`flex items-center gap-1 transition-colors hover:text-blue-600 ${
                    openDropdown === item.name ? "text-blue-600" : ""
                  }`}
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === item.name ? null : item.name
                    )
                  }
                  aria-haspopup="true"
                  aria-expanded={openDropdown === item.name}
                >
                  {item.name}
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      openDropdown === item.name ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Dropdown */}
                {openDropdown === item.name && (
                  <div className="absolute left-0 mt-3 w-64 rounded-lg bg-white shadow-xl border border-gray-200 animate-fadeIn">
                    <ul className="flex flex-col py-2">
                      {item.children.map((child) => (
                        <li key={child.name}>
                          <Link
                            href={child.href}
                            className={`block px-4 py-2 text-gray-700 rounded hover:bg-blue-50 hover:text-blue-600 transition-colors ${
                              pathname === child.href
                                ? "bg-blue-50 text-blue-600 font-semibold"
                                : ""
                            }`}
                            onClick={() => setOpenDropdown(null)}
                          >
                            {child.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.name}
                href={item.href}
                className={`hover:text-blue-600 transition-colors ${
                  pathname === item.href ? "text-blue-600 font-semibold" : ""
                }`}
              >
                {item.name}
              </Link>
            )
          )}
        </nav>

        {/* Donate Button */}
        <Link
          href="/donate"
          className="hidden lg:inline-block rounded-sm bg-blue-600 px-5 py-2 text-white font-semibold shadow hover:bg-blue-700 transition"
        >
          Donate
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 rounded-md hover:bg-gray-100 transition"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t shadow-lg animate-slideDown">
          <nav className="flex flex-col space-y-3 p-4 text-gray-700 font-medium">
            {navItems.map((item) =>
              item.children ? (
                <details key={item.name} className="group">
                  <summary className="cursor-pointer flex items-center justify-between rounded-lg p-2 hover:bg-blue-50 transition">
                    <span>{item.name}</span>
                    <ChevronDown
                      size={16}
                      className="ml-2 transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <ul className="ml-3 mt-2 space-y-2 border-l pl-3 border-gray-200">
                    {item.children.map((child) => (
                      <li key={child.name}>
                        <Link
                          href={child.href}
                          className="block rounded hover:bg-blue-50 px-2 py-1 transition"
                          onClick={() => setIsOpen(false)}
                        >
                          {child.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className="hover:text-blue-600 transition-colors rounded p-2"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              )
            )}

            {/* Mobile Donate Button */}
            <Link
              href="/donate"
              className="rounded bg-blue-600 px-5 py-2 text-white font-semibold shadow hover:bg-blue-700 transition text-center"
            >
              Donate
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
