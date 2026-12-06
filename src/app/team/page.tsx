import Team from "@/components/stratovane/team";
import { teamData } from "@/lib/content";
import type { Metadata } from "next";
import { COMPANY } from "@/lib/brand";

export const metadata: Metadata = {
  title: `Team · ${COMPANY}`,
  description:
    "The Cryostat Inc. team, mentor, advisors and the scientific work the project builds on.",
};

export default function TeamPage() {
  return <Team data={teamData} />;
}
