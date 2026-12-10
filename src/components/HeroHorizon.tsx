"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { PROFILE_DATA, SECTION_COLORS } from "@/data/portfolioData";
import { withBasePath } from "@/lib/basePath";
import { HorizonStripe } from "@/components/motifs/HorizonStripe";

export function HeroHorizon() {
  return (
    <section
      id="top"
      aria-label="Personnel Overview"
      className="py-14 md:py-20 lg:min-h-[calc(100vh-70px)] lg:flex lg:items-center border-b border-[var(--border-hairline)]"
    >
      <div className="w-full max-w-[1180px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-10 items-start">
          {/* Left 7 Columns: Flush-Left Display Title, Full-Width 6px Horizon Stripe & Bio */}
          <div className="lg:col-span-7 text-left">
            <div className="font-mono text-[11px] leading-none text-[var(--text-muted)] mb-5">
              {PROFILE_DATA.dossierId} · {PROFILE_DATA.organization} PIONEER
              DOSSIER
            </div>

            <h1 className="text-left text-[clamp(3.1rem,6.4vw,5.4rem)] font-semibold tracking-[-0.038em] leading-[1.08] text-[var(--text-primary)]">
              Satya Darma
              <br />
              Padmakumara
            </h1>

            {/* Full-Column 6px (3 x 2px) Architectural Horizon Stripe */}
            <HorizonStripe className="w-full mt-6 mb-6" bandClassName="h-[2px]" />

            <p className="text-[13.5px] leading-[1.68] text-[var(--text-muted)] w-full">
              {PROFILE_DATA.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#archives"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#E65525] text-[#F0EFEA] text-[13px] font-medium hover:bg-[#cf491d] transition-colors"
              >
                <span>Explore Selected Work</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={withBasePath(PROFILE_DATA.cvPath)}
                download="Satya_Darma_Padmakumara_CV.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--border-hairline)] bg-[var(--bg-panel)] text-[13px] font-medium text-[var(--text-primary)] hover:bg-[#1A1B1E] hover:text-[#F0EFEA] hover:border-[#1A1B1E] transition-colors"
              >
                <span>Curriculum Vitae (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right 5 Columns: Trimounts Charcoal Dossier Anchor Block */}
          <aside
            aria-label="Personnel Specification Block"
            className="relative overflow-hidden lg:col-span-5 text-left bg-[#1A1B1E] text-[#F0EFEA] border border-[#2C2F36] border-t-2 border-t-[#E65525] p-6 sm:p-7"
          >
            <img
              src={withBasePath("/assets/arknights/logo_columbia.png")}
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none absolute -right-7 -bottom-7 w-36 h-36 object-contain opacity-[0.06]"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-4 font-mono text-[11px] leading-none">
                <span className="text-[#C8C6BE] tracking-[0.06em]">
                  PERSONNEL SPECIFICATION
                </span>
                <span className="text-[#E5A93B]">{PROFILE_DATA.dossierId}</span>
              </div>

              <div className="divide-y divide-[#2C2F36] mt-4 border-t border-[#2C2F36]">
                <div className="py-3.5">
                  <div className="text-[11px] text-[#8A8D95]">Discipline</div>
                  <div className="text-[14px] font-semibold text-[#F0EFEA] mt-0.5">
                    {PROFILE_DATA.discipline}
                  </div>
                  <div className="text-[12px] text-[#C8C6BE] mt-0.5">
                    {PROFILE_DATA.degreeLabel}
                  </div>
                </div>

                <div className="py-3.5">
                  <div className="text-[11px] text-[#8A8D95]">
                    Cohort & Standing
                  </div>
                  <div className="font-mono text-[12px] text-[#F0EFEA] mt-1">
                    {PROFILE_DATA.cohortSummary}
                  </div>
                </div>

                <div className="py-3.5">
                  <div className="text-[11px] text-[#8A8D95]">
                    Assigned Sections
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-5 font-mono text-[12px] text-[#F0EFEA]">
                    <span className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 shrink-0"
                        style={{ backgroundColor: SECTION_COLORS["S.I.S."] }}
                      />
                      S.I.S.
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 shrink-0"
                        style={{ backgroundColor: SECTION_COLORS["STRU"] }}
                      />
                      STRU
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 shrink-0"
                        style={{ backgroundColor: SECTION_COLORS["ENG"] }}
                      />
                      ENG
                    </span>
                  </div>
                </div>

                <div className="pt-3.5">
                  <div className="text-[11px] text-[#8A8D95]">
                    Coordinates & Base
                  </div>
                  <div className="font-mono text-[12px] text-[#F0EFEA] mt-1">
                    {PROFILE_DATA.coordinates}
                  </div>
                  <div className="text-[12px] text-[#C8C6BE] mt-0.5">
                    {PROFILE_DATA.location}
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
