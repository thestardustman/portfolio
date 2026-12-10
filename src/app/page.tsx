import React from "react";
import { HorizonStripe } from "@/components/motifs/HorizonStripe";
import { TopTelemetryNavbar } from "@/components/TopTelemetryNavbar";
import { IgnitionOverlay } from "@/components/IgnitionOverlay";
import { HeroHorizon } from "@/components/HeroHorizon";
import { ExperimentLogs } from "@/components/ExperimentLogs";
import { HamhrrCorridorBand } from "@/components/HamhrrCorridorBand";
import { TechnicalSpecs } from "@/components/TechnicalSpecs";
import { ClearanceRecords } from "@/components/ClearanceRecords";
import { CommsFooter } from "@/components/CommsFooter";
import { AdAstraTapeDeck } from "@/components/AdAstraTapeDeck";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <HorizonStripe className="w-full" />
      <IgnitionOverlay />
      <TopTelemetryNavbar />

      <main className="flex-1">
        <HeroHorizon />
        <ExperimentLogs />
        <HamhrrCorridorBand />
        <TechnicalSpecs />
        <ClearanceRecords />
      </main>

      <CommsFooter />
      <AdAstraTapeDeck />
    </div>
  );
}
