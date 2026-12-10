import React from "react";

interface HorizonStripeProps {
  className?: string;
  bandClassName?: string;
}

/**
 * Signature Arknights: Lone Trail 3-band flat horizontal stripe:
 * Burnt Orange (#E65525), Signal Ochre (#E5A93B), Aerospace Teal (#32A89C)
 * stacked flush with zero gaps or gradients.
 */
export function HorizonStripe({
  className = "w-full",
  bandClassName = "h-[4px]",
}: HorizonStripeProps) {
  return (
    <div className={`flex flex-col gap-0 ${className}`} aria-hidden="true">
      <div className={`${bandClassName} w-full bg-[#E65525]`} />
      <div className={`${bandClassName} w-full bg-[#E5A93B]`} />
      <div className={`${bandClassName} w-full bg-[#32A89C]`} />
    </div>
  );
}
