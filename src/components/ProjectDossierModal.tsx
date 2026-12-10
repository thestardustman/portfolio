"use client";

import React, { useEffect } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { ExperimentLog, SECTION_COLORS } from "@/data/portfolioData";
import { withBasePath } from "@/lib/basePath";

interface ProjectDossierModalProps {
  project: ExperimentLog | null;
  onClose: () => void;
}

export function ProjectDossierModal({
  project,
  onClose,
}: ProjectDossierModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const deptColor = SECTION_COLORS[project.section];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#121316]/80"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ borderLeftWidth: "3px", borderLeftColor: deptColor }}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-[var(--text-primary)] text-left"
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)]">
          <div className="flex items-center gap-2.5 font-mono text-[11px] text-[var(--text-muted)]">
            <span
              aria-hidden="true"
              className="w-2 h-2 shrink-0"
              style={{ backgroundColor: deptColor }}
            />
            <span>{project.catalogId}</span>
            <span>·</span>
            <span>{project.section}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <span>Close</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Optional Image when populated in portfolioData.ts */}
        {project.imageUrl && project.imageUrl.trim().length > 0 && (
          <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-panel)]">
            <img
              src={withBasePath(project.imageUrl)}
              alt={project.title}
              className="w-full h-60 object-cover block"
            />
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          <div>
            <p className="text-[12px] text-[var(--text-muted)] mb-2">
              {project.sectionName}
            </p>
            <h3
              id="dossier-modal-title"
              className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] leading-tight"
            >
              {project.title}
            </h3>
            <p className="text-[13px] leading-[1.68] text-[var(--text-muted)] mt-4">
              {project.dossier.objective}
            </p>
          </div>

          {/* Metrics Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-[var(--border-hairline)]">
            {project.metrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={`py-4 ${
                  idx > 0
                    ? "border-t sm:border-t-0 sm:border-l border-[var(--border-hairline)] sm:pl-4"
                    : ""
                } ${idx < project.metrics.length - 1 ? "sm:pr-4" : ""}`}
              >
                <div className="text-[11px] text-[var(--text-faint)]">
                  {metric.label}
                </div>
                <div
                  className={`font-mono text-[12px] mt-1 ${
                    metric.isPlaceholder
                      ? "text-[var(--text-muted)]"
                      : "text-[var(--text-primary)]"
                  }`}
                >
                  {metric.value}
                </div>
              </div>
            ))}
          </div>

          {/* Methodology */}
          <div className="space-y-3">
            <h4 className="text-[12px] font-semibold text-[var(--text-primary)]">
              Methodology
            </h4>
            <ol className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              {project.dossier.methodology.map((step, index) => (
                <li
                  key={index}
                  className="py-3 flex items-baseline gap-4 text-[13px] leading-[1.65] text-[var(--text-muted)]"
                >
                  <span className="font-mono text-[11px] text-[var(--text-faint)] shrink-0">
                    0{index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Architecture Notes */}
          <div className="space-y-2">
            <h4 className="text-[12px] font-semibold text-[var(--text-primary)]">
              Architecture
            </h4>
            <p className="text-[13px] leading-[1.65] text-[var(--text-muted)]">
              {project.dossier.architectureNotes}
            </p>
          </div>

          {/* Instrumentation & Links */}
          <div className="pt-6 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-mono text-[11px] text-[var(--text-muted)]">
              {project.techStack.join(" · ")}
            </p>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[var(--border-hairline)] text-[12px] font-medium hover:bg-[#1A1B1E] hover:text-[#F0EFEA] hover:border-[#1A1B1E] transition-colors"
                >
                  <span>Source Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="text-[12px] text-[var(--text-faint)]">
                  Repository pending publication
                </span>
              )}

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#E65525] text-[#F0EFEA] text-[12px] font-medium hover:bg-[#cf491d] transition-colors"
                >
                  <span>{project.demoLabel || "Live Deployment"}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
