"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROFILE_DATA } from "@/data/portfolioData";
import { withBasePath } from "@/lib/basePath";
import { RhineLabLogo } from "@/components/motifs/RhineLabLogo";

export function CommsFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = PROFILE_DATA.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2600);
  };

  return (
    <footer
      id="comms"
      aria-label="Correspondence"
      className="py-20 md:py-28 pb-28 bg-[#1A1B1E] text-[#F0EFEA] border-t-2 border-[#E65525] text-left"
    >
      <div className="max-w-[1180px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-14">
          <span className="block font-mono text-[12px] text-[#E5A93B] mb-2">
            04
          </span>
          <h2 className="text-[clamp(2rem,3.8vw,3.25rem)] font-semibold tracking-[-0.03em] leading-none text-[#F0EFEA]">
            Correspondence
          </h2>
        </div>

        {/* 12-Column Flush-Left Swiss Charcoal Footer Grid (4 / 5 / 3) */}
        <div className="pt-10 border-t border-[#2C2F36] grid grid-cols-1 md:grid-cols-12 gap-y-10 md:gap-x-8">
          {/* Direct Email & Copy Control */}
          <div className="md:col-span-4">
            <div className="text-[11px] text-[#8A8D95]">Electronic Mail</div>
            <div className="text-[18px] font-medium text-[#F0EFEA] mt-1 break-all">
              {PROFILE_DATA.email}
            </div>

            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                className="inline-flex items-center gap-2 px-4 py-2 border border-[#3A3D45] text-[12px] font-medium text-[#F0EFEA] hover:bg-[#E65525] hover:border-[#E65525] transition-colors cursor-pointer"
              >
                {copied && (
                  <span className="status-led inline-block w-1.5 h-1.5 bg-[#32A89C]" />
                )}
                <span>
                  {copied ? "Copied to Clipboard" : "Copy Email Address"}
                </span>
              </button>
            </div>
          </div>

          {/* External Channels */}
          <div className="md:col-span-5 space-y-3">
            <div className="text-[11px] text-[#8A8D95]">Channels & Dossier</div>

            <div className="flex flex-col items-start gap-2.5">
              <a
                href={PROFILE_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#F0EFEA] hover:text-[#E65525] transition-colors"
              >
                <span>GitHub ({PROFILE_DATA.githubHandle})</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={PROFILE_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#F0EFEA] hover:text-[#E65525] transition-colors"
              >
                <span>LinkedIn (Satya Darma Padmakumara)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={withBasePath(PROFILE_DATA.cvPath)}
                download="Satya_Darma_Padmakumara_CV.pdf"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#F0EFEA] hover:text-[#E65525] transition-colors"
              >
                <span>Curriculum Vitae (PDF)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Colophon with Rhine Lab Insignia */}
          <div className="md:col-span-3 space-y-1.5 font-mono text-[11px] text-[#C8C6BE]">
            <div className="flex items-center gap-2.5 text-[#F0EFEA] font-sans text-[12px] font-semibold tracking-[0.06em] mb-2.5">
              <RhineLabLogo className="h-8 w-8 shrink-0" />
              <span>{PROFILE_DATA.organization}</span>
              <span className="w-2 h-2 bg-[#F0EFEA] shrink-0" aria-hidden="true" />
              <span className="font-mono text-[11px] font-normal text-[#C8C6BE]">
                {PROFILE_DATA.departmentCode}
              </span>
            </div>
            <div>{PROFILE_DATA.dossierId}</div>
            <div>{PROFILE_DATA.location}</div>
            <div>{PROFILE_DATA.coordinates}</div>
          </div>
        </div>

        {/* Bottom Colophon Credit & Official Insignia Strip */}
        <div className="mt-14 pt-6 border-t border-[#2C2F36] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-mono text-[11px] text-[#8A8D95]">
            Visual system inspired by Dieter Rams &amp; Arknights: Lone Trail.
          </p>

          <div className="flex items-center gap-4 opacity-55">
            <img
              src={withBasePath("/assets/arknights/logo_rhine.png")}
              alt="Rhine Lab"
              className="h-6 w-auto select-none"
            />
            <img
              src={withBasePath("/assets/arknights/logo_columbia.png")}
              alt="Columbia"
              className="h-5 w-auto select-none"
            />
            <img
              src={withBasePath("/assets/arknights/logo_lonetrail.png")}
              alt="Lone Trail"
              className="h-4 w-auto select-none"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
