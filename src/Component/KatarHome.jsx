import React from "react";

function KatarHome() {
  return (
    <div className="relative w-full mt-16 sm:mt-[72px] overflow-hidden bg-slate-900">
      {/* Background Image */}
      <img
        src="/Our Story Image.png"
        alt="Qatar Background"
        loading="eager"
        fetchPriority="high"
        className="w-full h-auto block"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}

export default KatarHome;
