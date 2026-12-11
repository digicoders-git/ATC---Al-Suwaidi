import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaLinkedinIn,
} from "react-icons/fa";

export default function RightSocialMedia() {
  const socials = [
    {
      icon: FaFacebookF,
      link: "https://www.facebook.com/share/1JqUbVkVuF/?mibextid=wwXIfr",
      label: "Facebook",
    },
    {
      icon: FaInstagram,
      link: "https://www.instagram.com/alsuwaiditechnicalcenter",
      label: "Instagram",
    },
    {
      icon: FaWhatsapp,
      link: "https://wa.me/97451711104",
      label: "WhatsApp",
    },
  ];

  return (
    <div
      className="fixed right-2 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-1.5"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {socials.map((item, idx) => {
        const Icon = item.icon;
        return (
          <a
            key={idx}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            className="group relative w-10 h-10 rounded-[4px]
                       bg-gradient-to-br from-orange-500 via-orange-600 to-red-600
                       border border-white/35 hover:border-white
                       flex items-center justify-center
                       shadow-[0_4px_14px_rgba(0,0,0,0.22)]
                       hover:scale-105 transition-[transform,border-color,box-shadow] duration-200"
          >
            {/* Icon */}
            <Icon className="text-white text-base" />

            {/* Hover Tooltip */}
            <span
              className="pointer-events-none invisible opacity-0 translate-x-1.5
                         group-hover:visible group-hover:opacity-100 group-hover:translate-x-0
                         absolute right-12
                         bg-slate-900 text-white text-xs font-semibold px-2.5 py-1 rounded-[4px]
                         border border-slate-700 shadow-lg
                         whitespace-nowrap transition-[opacity,transform] duration-200"
            >
              {item.label}
            </span>
          </a>
        );
      })}
    </div>
  );
}
