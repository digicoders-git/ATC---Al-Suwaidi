import React from "react";
import { Crown, Briefcase, Users } from "lucide-react";
import "./orgchart.css";
import ScrollReveal from "./ScrollReveal";

export default function OrgChart() {
  const columns = [
    {
      department: "Sales & Accounts",
      items: [
        { role: "Sales Manager", level: "Head" },
        { role: "Chief Accountant" },
        { role: "Accountant" },
        { role: "Cashier / Accounts Clerk" },
      ],
    },
    {
      department: "Purchasing & Accounts",
      items: [
        { role: "Purchasing Manager", level: "Head" },
        { role: "Chief Accountant" },
        { role: "Accountant" },
        { role: "Cashier / Accounts Clerk" },
      ],
    },
    {
      department: "Operations & Workshop",
      items: [
        { role: "Engineer", level: "Head" },
        { role: "Foreman" },
        { role: "Technicians" },
        { role: "Helpers" },
      ],
    },
  ];

  return (
    <section
      className="py-12 md:py-14 bg-gradient-to-b from-slate-50 via-white to-slate-50 overflow-x-clip"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Heading */}
        <ScrollReveal direction="left" className="text-center mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <Users size={14} />
            Company Structure
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Organization{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
              Chart
            </span>
          </h2>
          <p className="text-gray-600 text-sm md:text-base mt-2 font-normal">
            Structured leadership hierarchy and reporting flow across departments
          </p>
        </ScrollReveal>

        {/* Chart Container */}
        <ScrollReveal direction="right" className="bg-white rounded-[5px] border border-gray-200/80 shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-5 sm:p-8 md:p-10">
          {/* Level 1 & 2: Top Executive Hierarchy */}
          <div className="flex flex-col items-center">
            {/* Managing Director */}
            <div className="relative bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-[5px] px-7 py-4 min-w-[240px] sm:min-w-[270px] text-center shadow-[0_8px_24px_rgba(15,23,42,0.2)] border-t-4 border-orange-500">
              <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-orange-400 font-semibold mb-1">
                <Crown size={13} />
                Executive Leadership
              </div>
              <div className="text-base sm:text-lg font-bold tracking-tight">
                Managing Director
              </div>
            </div>

            {/* Connector: MD -> GM */}
            <div className="w-0.5 h-7 bg-orange-500" />

            {/* General Manager */}
            <div className="relative bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-[5px] px-7 py-3.5 min-w-[230px] sm:min-w-[260px] text-center shadow-[0_8px_24px_rgba(234,88,12,0.25)]">
              <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-orange-100 font-medium mb-0.5">
                <Briefcase size={12} />
                Operations Head
              </div>
              <div className="text-base sm:text-lg font-bold tracking-tight">
                General Manager
              </div>
            </div>

            {/* Stem down from General Manager (Desktop Tree) */}
            <div className="hidden md:block w-0.5 h-8 bg-orange-500" />
          </div>

          {/* Desktop Horizontal T-Branch Bar spanning exact centers of 3 columns (16.6667% to 83.3333%) */}
          <div className="hidden md:block relative h-8">
            {/* Horizontal connecting line */}
            <div
              className="absolute top-0 h-0.5 bg-orange-500"
              style={{ left: "16.6667%", right: "16.6667%" }}
            />
            {/* 3 vertical drops directly into column tops */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-orange-500 -translate-x-1/2"
              style={{ left: "16.6667%" }}
            />
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-orange-500 -translate-x-1/2"
              style={{ left: "50%" }}
            />
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-orange-500 -translate-x-1/2"
              style={{ left: "83.3333%" }}
            />
          </div>

          {/* Mobile Vertical Connector into Branches */}
          <div className="md:hidden flex justify-center">
            <div className="w-0.5 h-6 bg-orange-500" />
          </div>

          {/* 3 Department Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0">
            {columns.map((col, colIdx) => (
              <ScrollReveal key={colIdx} index={colIdx} delay={colIdx * 0.08} className="flex flex-col items-center md:px-4">
                {/* Mobile Branch Header Connector */}
                <div className="w-full max-w-[260px] md:max-w-[240px]">
                  {col.items.map((node, idx) => {
                    const isHead = node.level === "Head";
                    return (
                      <div key={idx} className="flex flex-col items-center">
                        <div
                          className={`w-full text-center px-4 py-3 rounded-[5px] border transition-all duration-200 hover:-translate-y-0.5 ${
                            isHead
                              ? "bg-orange-50 border-orange-300 border-t-4 border-t-orange-600 text-gray-900 shadow-[0_6px_18px_rgba(234,88,12,0.12)]"
                              : "bg-white border-gray-200 border-l-4 border-l-orange-500 text-gray-800 shadow-[0_4px_14px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.1)]"
                          }`}
                        >
                          {isHead && (
                            <div className="text-[10px] uppercase tracking-wider text-orange-600 font-semibold mb-0.5">
                              {col.department}
                            </div>
                          )}
                          <div
                            className={`text-sm sm:text-[15px] ${
                              isHead ? "font-bold text-gray-900" : "font-medium text-gray-800"
                            }`}
                          >
                            {node.role}
                          </div>
                        </div>

                        {/* Vertical connector between stacked roles */}
                        {idx < col.items.length - 1 && (
                          <div className="relative flex flex-col items-center">
                            <div className="w-0.5 h-5 bg-orange-400" />
                            <div className="w-1.5 h-1.5 bg-orange-500 rotate-45 -mt-1" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
