import React from "react";
import { ArrowUpRight } from "lucide-react";
import { CLEARANCE_RECORDS } from "@/data/portfolioData";
import { withBasePath } from "@/lib/basePath";

export function ClearanceRecords() {
  return (
    <section
      id="records"
      aria-label="Curriculum and Records"
      className="py-24 md:py-32 border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-[1180px] mx-auto px-6 md:px-12">
        {/* Section Header — Strictly Flush-Left */}
        <div className="mb-14 text-left">
          <span className="block font-mono text-[12px] text-[var(--text-muted)] mb-2">
            03
          </span>
          <h2 className="text-[clamp(2rem,3.8vw,3.25rem)] font-semibold tracking-[-0.03em] leading-none text-[var(--text-primary)]">
            Curriculum & Records
          </h2>
        </div>

        {/* Column Legend (Desktop) */}
        <div className="hidden md:grid md:grid-cols-12 gap-x-6 pb-3 border-b border-[var(--border-hairline)] text-[11px] text-[var(--text-faint)] text-left">
          <div className="col-span-2">Period</div>
          <div className="col-span-2">Category</div>
          <div className="col-span-4">Institution & Role</div>
          <div className="col-span-4">Notes</div>
        </div>

        {/* Unboxed Horizontal-Ruled Swiss Ledger */}
        <div className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)] text-left">
          {CLEARANCE_RECORDS.map((record) => (
            <div
              key={record.id}
              className={`grid grid-cols-1 md:grid-cols-12 gap-y-2 md:gap-x-6 py-6 ${
                record.isPlaceholder ? "opacity-70" : ""
              }`}
            >
              <div className="md:col-span-2 font-mono text-[12px] text-[var(--text-muted)]">
                {record.period}
              </div>

              <div className="md:col-span-2 text-[13px] text-[var(--text-muted)]">
                {record.category}
              </div>

              <div className="md:col-span-4">
                <div className="text-[15px] font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                  {record.institution}
                </div>
                <div className="text-[13px] text-[var(--text-muted)] mt-0.5">
                  {record.role}
                </div>
              </div>

              <div className="md:col-span-4 text-[13px] leading-[1.6] text-[var(--text-muted)]">
                <p>{record.details}</p>
                {record.certificatePath && (
                  <a
                    href={withBasePath(record.certificatePath)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--text-primary)] hover:text-[#E65525] transition-colors"
                  >
                    <span>{record.certificateLabel || "View Certificate"}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
