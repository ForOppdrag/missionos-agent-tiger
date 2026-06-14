import type { TigerInput, TigerOutput, AgentContext, AgentResult, TigerTaskType } from "./types";

export type { TigerInput, TigerOutput, AgentContext, AgentResult, TigerTaskType };
export { TIGER_TASK_TYPES } from "./types";

/**
 * Tiger J. — Mission Discovery Lead
 *
 * Transforms a vague client need into a structured mission brief.
 * Identifies objectives, deliverables, constraints, success criteria,
 * and generates clarifying questions for missing information.
 *
 * Supports form mode, chat mode, and manual task mode.
 * Does not require human review by default (output is advisory).
 *
 * @param input  - The raw client need + optional context fields
 * @param context - Optional mission/expert/company context
 * @param userId  - Authenticated user ID for audit trail
 *
 * Licensed implementation — available via the MissionOS platform.
 * Contact: team@oppdrag.tech | https://oppdrag.tech/missionos
 */
export async function runTigerAgent(
  _input: TigerInput,
  _context?: AgentContext,
  _userId?: string
): Promise<AgentResult<TigerOutput>> {
  throw new Error(
    "Tiger J. requires a MissionOS license. See https://oppdrag.tech/missionos"
  );
}

/**
 * Tiger J. in chat mode — conversational mission scoping.
 * Maintains conversation history across messages.
 */
export async function runTigerChat(params: {
  message: string;
  conversationId?: string;
  context?: AgentContext;
  userId?: string;
}): Promise<{
  conversationId: string;
  reply: string;
  requiresHumanReview: boolean;
}> {
  void params;
  throw new Error(
    "Tiger J. chat mode requires a MissionOS license. See https://oppdrag.tech/missionos"
  );
}

/**
 * Run a specific Tiger J. task by type.
 * Returns a structured output suitable for human review.
 */
export async function runTigerTask(params: {
  taskType: TigerTaskType;
  instruction: string;
  input: TigerInput;
  context?: AgentContext;
  userId?: string;
}): Promise<AgentResult<TigerOutput>> {
  void params;
  throw new Error(
    "Tiger J. task mode requires a MissionOS license. See https://oppdrag.tech/missionos"
  );
}
