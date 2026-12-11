import { useState, useEffect } from "react";
import { useTranslator } from "./GoogleTranslateProvider";

function UKFlagSVG() {
  return (
    <svg viewBox="0 0 60 30" className="w-full h-full object-cover" aria-hidden="true">
      <clipPath id="uk-clip">
        <rect width="60" height="30" />
      </clipPath>
      <g clipPath="url(#uk-clip)">
        <rect width="60" height="30" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="3.5" />
        <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}

function QatarFlagSVG() {
  return (
    <svg viewBox="0 0 60 30" className="w-full h-full object-cover" aria-hidden="true">
      <rect width="60" height="30" fill="#8A1538" />
      <polygon
        fill="#FFFFFF"
        points="0,0 18,0 23,2.5 18,5 23,7.5 18,10 23,12.5 18,15 23,17.5 18,20 23,22.5 18,25 23,27.5 18,30 0,30"
      />
    </svg>
  );
}

export default function GoogleTranslateButton() {
  const changeLang = useTranslator();
  const [activeLang, setActiveLang] = useState("en");

  useEffect(() => {
    const match = document.cookie.match(/googtrans=\/[^/]+\/([^;]+)/);
    if (match && match[1] === "ar") {
      setActiveLang("ar");
    }
  }, []);

  const switchTo = (lang) => {
    setActiveLang(lang);
    if (typeof changeLang === "function") {
      changeLang(lang);
    }
  };

  const isArabic = activeLang === "ar";

  return (
    <button
      type="button"
      onClick={() => switchTo(isArabic ? "en" : "ar")}
      aria-label={isArabic ? "Switch language to English" : "Switch language to Arabic"}
      title={isArabic ? "Arabic (Click for English)" : "English (Click for Arabic)"}
      aria-pressed={isArabic}
      className="relative w-14 h-7 rounded-full p-0.5 bg-gray-100 border-2 border-gray-200 shadow-inner cursor-pointer transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-orange-400/50 select-none notranslate"
    >
      <span className="relative flex items-center w-full h-full rounded-full overflow-hidden">
        {/* Background Flag */}
        <span className="absolute inset-0 w-full h-full pointer-events-none">
          {isArabic ? <QatarFlagSVG /> : <UKFlagSVG />}
        </span>

        {/* Sliding Knob */}
        <span
          className={`relative z-10 w-5 h-5 rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.35)] border border-gray-200 transform transition-transform duration-300 ease-in-out ${
            isArabic ? "translate-x-7" : "translate-x-0"
          }`}
        />
      </span>
    </button>
  );
}
