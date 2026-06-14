// ─── Tiger J. — Mission Discovery Lead ────────────────────────────────────────
// Part of the MissionOS AI Agent Platform by Oppdrag
// https://oppdrag.tech/missionos

export interface TigerInput {
  /** The raw client need description (min 10, max 5000 characters) */
  clientNeed: string;
  /** Domain or technical area (e.g. "Data Engineering", "Cybersecurity") */
  domain?: string;
  /** Client industry (e.g. "Finance", "Healthcare") */
  industry?: string;
  /** Budget range or constraints */
  budget?: string;
  /** Urgency level ("ASAP", "2 months", etc.) */
  urgency?: string;
}

export interface TigerOutput {
  /** One-paragraph summary of the structured mission */
  summary: string;
  /** Business context derived from client need */
  businessContext: string;
  /** Clarified mission objectives */
  objectives: string[];
  /** Expected deliverables */
  deliverables: string[];
  /** Constraints identified (budget, timing, stack, access) */
  constraints: string[];
  /** Success criteria for the mission */
  successCriteria: string[];
  /** Information missing to fully scope the mission */
  missingInformation: string[];
  /** Questions to ask the client to fill the gaps */
  clientQuestions: string[];
  /** "fixed_price" | "time_and_material" | "consulting_day" */
  recommendedMissionFormat: string;
  /** Agent confidence in the output: 0–100 */
  confidenceScore: number;
}

export interface AgentContext {
  missionId?: string;
  expertId?: string;
  companyId?: string;
  /** Free-text additional context injected into the LLM prompt */
  freeTextContext?: string;
  source?: "manual_chat" | "form" | "admin" | "cockpit";
}

export interface AgentResult<T = Record<string, unknown>> {
  success: boolean;
  agentRunId: string;
  output: T;
  requiresHumanReview: boolean;
  error?: string;
}

export const TIGER_TASK_TYPES = [
  "clarify_client_need",
  "generate_mission_brief",
  "generate_client_questions",
  "define_success_criteria",
  "prepare_mission_scope",
] as const;

export type TigerTaskType = (typeof TIGER_TASK_TYPES)[number];
