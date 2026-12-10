import React from "react";
import { EQUIPMENT_SPECS, SECTION_COLORS } from "@/data/portfolioData";

export function TechnicalSpecs() {
  return (
    <section
      id="specs"
      aria-label="Technical Specifications"
      className="py-24 md:py-32 border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-[1180px] mx-auto px-6 md:px-12">
        {/* Section Header — Strictly Flush-Left */}
        <div className="mb-14 text-left">
          <span className="block font-mono text-[12px] text-[var(--text-muted)] mb-2">
            02
          </span>
          <h2 className="text-[clamp(2rem,3.8vw,3.25rem)] font-semibold tracking-[-0.03em] leading-none text-[var(--text-primary)]">
            Technical Specifications
          </h2>
        </div>

        {/* Unboxed 3-Column Swiss Specification Grid with Department Swatches */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-12 text-left">
          {EQUIPMENT_SPECS.map((col) => {
            const deptColor = SECTION_COLORS[col.sectionCode];
            return (
              <div
                key={col.id}
                style={{ borderTopWidth: "2px", borderTopColor: deptColor }}
                className="pt-5"
              >
                <div className="mb-6">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 shrink-0"
                      style={{ backgroundColor: deptColor }}
                    />
                    <span>
                      {col.sectionCode} · {col.subtitle}
                    </span>
                  </div>
                  <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-[var(--text-primary)] mt-1.5">
                    {col.title}
                  </h3>
                </div>

                <div className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
                  {col.items.map((item) => (
                    <div key={item.code} className="py-4">
                      <div className="font-mono text-[11px] text-[var(--text-faint)]">
                        {item.code}
                      </div>
                      <div className="text-[14px] font-medium text-[var(--text-primary)] mt-1">
                        {item.name}
                      </div>
                      <p className="text-[13px] leading-[1.6] text-[var(--text-muted)] mt-1">
                        {item.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
