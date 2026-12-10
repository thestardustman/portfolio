"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  EXPERIMENT_LOGS,
  ExperimentLog,
  SECTION_COLORS,
  SECTION_FILTERS,
  SectionCode,
} from "@/data/portfolioData";
import { ProjectDossierModal } from "@/components/ProjectDossierModal";

export function ExperimentLogs() {
  const [activeSection, setActiveSection] = useState<SectionCode>("ALL");
  const [selectedProject, setSelectedProject] = useState<ExperimentLog | null>(
    null
  );

  const filteredLogs = useMemo(() => {
    if (activeSection === "ALL") return EXPERIMENT_LOGS;
    return EXPERIMENT_LOGS.filter((log) => log.section === activeSection);
  }, [activeSection]);

  return (
    <section
      id="archives"
      aria-label="Selected Investigations"
      className="py-24 md:py-32"
    >
      <div className="max-w-[1180px] mx-auto px-6 md:px-12">
        {/* Section Header + Color-Coded Rhine Lab Filter Strip */}
        <div className="mb-14 grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-x-8 items-end">
          <div className="md:col-span-7 text-left">
            <span className="block font-mono text-[12px] text-[var(--text-muted)] mb-2">
              01
            </span>
            <h2 className="text-[clamp(2rem,3.8vw,3.25rem)] font-semibold tracking-[-0.03em] leading-none text-[var(--text-primary)]">
              Selected Investigations
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter investigations by Rhine Lab section"
            className="md:col-span-5 flex flex-wrap items-center gap-6 text-left"
          >
            {SECTION_FILTERS.map((tab) => {
              const isActive = activeSection === tab.id;
              const tabColor =
                tab.id === "ALL" ? "#E65525" : SECTION_COLORS[tab.id];
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveSection(tab.id)}
                  style={
                    isActive
                      ? { borderBottomColor: tabColor }
                      : { borderBottomColor: "transparent" }
                  }
                  className={`pb-1.5 inline-flex items-center gap-2 text-[13px] font-medium border-b-2 transition-colors cursor-pointer ${
                    isActive
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tab.id !== "ALL" && (
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 shrink-0"
                      style={{ backgroundColor: SECTION_COLORS[tab.id] }}
                    />
                  )}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Shared Grid Frame ensuring Header & Rows share identical horizontal tracks */}
        <div className="-mx-3">
          {/* Column Headers (Desktop) */}
          <div className="hidden md:grid md:grid-cols-12 md:gap-x-6 w-full px-3 pb-3 border-b border-[var(--border-hairline)] text-[11px] text-[var(--text-faint)] text-left">
            <div className="md:col-span-1">Index</div>
            <div className="md:col-span-6">Investigation</div>
            <div className="md:col-span-2">Section</div>
            <div className="md:col-span-3">Key Metric</div>
          </div>

          {/* Unboxed Swiss Editorial Index Rows */}
          <div className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredLogs.map((project) => {
                const deptColor = SECTION_COLORS[project.section];
                return (
                  <motion.button
                    key={project.catalogId}
                    type="button"
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.14, ease: "linear" }}
                    onClick={() => setSelectedProject(project)}
                    style={{ "--dept-color": deptColor } as React.CSSProperties}
                    className="group w-full px-3 py-7 border-0 text-left grid grid-cols-1 md:grid-cols-12 gap-y-2 md:gap-x-6 cursor-pointer hover:bg-[#1A1B1E] hover:text-[#F0EFEA] focus-visible:outline-none focus-visible:bg-[#1A1B1E] focus-visible:text-[#F0EFEA]"
                  >
                    {/* Index Number — highlights in department color on hover */}
                    <div className="md:col-span-1 font-mono text-[13px] font-medium text-[var(--text-muted)] group-hover:text-[var(--dept-color)] group-focus-visible:text-[var(--dept-color)] pt-0.5">
                      {project.index}
                    </div>

                    {/* Title + 1-Line Summary */}
                    <div className="md:col-span-6">
                      <div className="text-[18px] sm:text-[20px] font-semibold tracking-[-0.015em] leading-snug">
                        {project.title}
                      </div>
                      <p className="text-[13px] leading-[1.6] text-[var(--text-muted)] group-hover:text-[#B4B7BF] group-focus-visible:text-[#B4B7BF] mt-1">
                        {project.summary}
                      </p>
                    </div>

                    {/* Authentic Rhine Lab Section Code + Flat 8x8 Swatch */}
                    <div className="md:col-span-2 pt-0.5">
                      <div className="flex items-center gap-2 font-mono text-[12px] font-medium">
                        <span
                          aria-hidden="true"
                          className="w-2 h-2 shrink-0"
                          style={{ backgroundColor: deptColor }}
                        />
                        <span>{project.section}</span>
                      </div>
                      <div className="text-[12px] text-[var(--text-muted)] group-hover:text-[#A6A9B2] group-focus-visible:text-[#A6A9B2] mt-0.5">
                        {project.sectionName}
                      </div>
                    </div>

                    {/* Key Metric + Year */}
                    <div className="md:col-span-3 pt-0.5">
                      <div className="font-mono text-[12px]">
                        {project.keyMetric}
                      </div>
                      <div className="font-mono text-[11px] text-[var(--text-faint)] group-hover:text-[#8A8D95] group-focus-visible:text-[#8A8D95] mt-0.5">
                        {project.catalogId} · {project.year}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Specification Dossier Modal */}
      <ProjectDossierModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
