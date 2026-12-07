import Team from "@/components/stratotherm/team";
import { teamData } from "@/lib/content";
import type { Metadata } from "next";
import { COMPANY } from "@/lib/brand";

export const metadata: Metadata = {
  title: `Team · ${COMPANY}`,
  description:
    "The CryoStrat Inc. team, mentor and the scientific work the project builds on.",
};

export default function TeamPage() {
  return <Team data={teamData} />;
}
