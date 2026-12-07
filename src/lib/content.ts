import type { ActivityData, TeamData } from "@/lib/strato-api";
import teamJson from "../../mini-services/physics-service/data/team.json";
import activityJson from "../../mini-services/physics-service/data/activity.json";

/**
 * Content is imported at build time so the Team and Progress pages work even
 * when the Flask physics service is not running. The JSON files remain the
 * canonical editable source.
 */
export const teamData = teamJson as unknown as TeamData;
export const activityData = activityJson as unknown as ActivityData;
