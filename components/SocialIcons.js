import React from "react";
import { Facebook, Instagram, Linkedin } from "lucide-react";

const XIcon = ({ size = 20 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M18.244 2H21.5l-7.57 8.635L22 22h-6.637l-5.143-6.611L4.5 22H1.243l8.09-9.22L2 2h6.637l4.713 6.171L18.244 2z" />
  </svg>
);

const SocialIcons = () => {
  const icons = [
    { href: "#", icon: <Facebook size={20} />, bg: "bg-blue-600" },
    { href: "#", icon: <Instagram size={20} />, bg: "bg-pink-600" },
    { href: "#", icon: <Linkedin size={20} />, bg: "bg-blue-700" },
    { href: "#", icon: <XIcon size={20} />, bg: "bg-black" }, // X instead of Twitter
  ];

  return (
    <div className="hidden fixed top-[76%] left-0 transform -translate-y-1/2 lg:flex flex-col gap-3 z-50">
      {icons.map((item, index) => (
        <a
          key={index}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-12 h-12 flex items-center justify-center text-white rounded-r-md transition-transform transform hover:translate-x-2 ${item.bg}`}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
};

export default SocialIcons;
