"use client";

import React, { useEffect, useState } from "react";
import { NAV_LINKS, PROFILE_DATA } from "@/data/portfolioData";
import { RhineLabLogo } from "@/components/motifs/RhineLabLogo";
import { useTelemetry } from "@/context/TelemetryContext";

function formatWibClock(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

export function TopTelemetryNavbar() {
  const { theme, toggleTheme, isIgniting, triggerIgnition } = useTelemetry();
  const [clockText, setClockText] = useState("--:--:-- WIB");

  useEffect(() => {
    const updateClock = () => {
      setClockText(`${formatWibClock(new Date())} WIB`);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#1A1B1E] text-[#F0EFEA] border-b-2 border-[#E65525]">
      <div className="max-w-[1180px] mx-auto px-6 md:px-12">
        <div className="h-14 flex items-center justify-between gap-4">
          {/* Left: Rhine Lab Insignia + CMPT CTRL Charcoal Anchor */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
              if (window.location.hash) {
                window.history.replaceState(
                  null,
                  "",
                  window.location.pathname + window.location.search
                );
              }
            }}
            className="flex items-center gap-3 text-[#F0EFEA] hover:opacity-85 transition-opacity"
          >
            <RhineLabLogo className="h-9 w-9 shrink-0" />
            <span className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#F0EFEA]">
              {PROFILE_DATA.organization}
            </span>
            <span className="hidden sm:inline-block h-3.5 w-[1px] bg-[#32353D]" />
            <span className="hidden sm:inline-flex items-center gap-2 font-mono text-[11px] text-[#C8C6BE] tracking-[0.04em]">
              <span
                aria-hidden="true"
                className="w-2 h-2 bg-[#F0EFEA] shrink-0"
              />
              <span>{PROFILE_DATA.departmentCode}</span>
            </span>
          </a>

          {/* Center: Flush-Left Swiss Index Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.index}
                href={link.href}
                className="inline-flex items-baseline gap-1.5 text-[13px] text-[#C8C6BE] hover:text-[#F0EFEA] transition-colors"
              >
                <span className="font-mono text-[11px] text-[#9A9890]">
                  {link.index}
                </span>
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          {/* Right: Live LED Clock, Theme Switch, Ad Astra Trigger */}
          <div className="flex items-center gap-4">
            <div
              className="hidden md:flex items-center gap-2 font-mono text-[11px] text-[#C8C6BE] tabular-nums"
              aria-label="Local WIB Time"
            >
              <span className="status-led inline-block w-1.5 h-1.5 bg-[#32A89C]" />
              <span>{clockText}</span>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Dark Mode or Light Mode"
              className="text-[12px] font-medium text-[#C8C6BE] hover:text-[#F0EFEA] transition-colors cursor-pointer"
            >
              {theme === "light" ? "Dark Mode" : "Light Mode"}
            </button>

            <button
              type="button"
              onClick={() => void triggerIgnition()}
              className={`px-3 py-1 border text-[12px] font-medium transition-colors cursor-pointer ${
                isIgniting
                  ? "bg-[#E65525] border-[#E65525] text-[#F0EFEA]"
                  : "border-[#3A3D45] text-[#F0EFEA] hover:border-[#E65525] hover:text-[#E65525]"
              }`}
            >
              Ad Astra
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Compact Navigation Strip */}
        <nav
          aria-label="Compact Navigation"
          className="flex lg:hidden items-center justify-between gap-2 py-2.5 border-t border-[#2C2F36]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.index}
              href={link.href}
              className="inline-flex items-baseline gap-1 text-[11px] text-[#C8C6BE] hover:text-[#F0EFEA] whitespace-nowrap"
            >
              <span className="font-mono text-[10px] text-[#9A9890]">
                {link.index}
              </span>
              <span>{link.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
