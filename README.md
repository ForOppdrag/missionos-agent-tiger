# Tiger J. — Mission Discovery Lead

> **MissionOS AI Agent** · Part of the [Oppdrag](https://oppdrag.tech) platform

Tiger J. transforms vague client needs into structured, actionable mission briefs. Given a raw description, Tiger identifies objectives, deliverables, constraints, success criteria, and generates smart questions to fill information gaps.

---

## Role

| Field | Value |
|-------|-------|
| **Agent key** | `tiger` |
| **Role (FR)** | Responsable Découverte Mission |
| **Role (EN)** | Mission Discovery Lead |
| **Human review** | Not required by default |
| **Supported modes** | Form · Chat · Task |
| **LLM providers** | OpenAI · Anthropic · Mistral · Mock (offline fallback) |

---

## Input

```typescript
interface TigerInput {
  clientNeed: string;   // Required — raw client description (10–5000 chars)
  domain?: string;      // e.g. "Data Engineering", "Cybersecurity"
  industry?: string;    // e.g. "Finance", "Healthcare"
  budget?: string;      // e.g. "50k–80k€", "TBD"
  urgency?: string;     // e.g. "ASAP", "Q3 2026"
}
```

## Output

```typescript
interface TigerOutput {
  summary: string;
  businessContext: string;
  objectives: string[];
  deliverables: string[];
  constraints: string[];
  successCriteria: string[];
  missingInformation: string[];
  clientQuestions: string[];           // Questions to send to the client
  recommendedMissionFormat: string;    // "fixed_price" | "time_and_material"
  confidenceScore: number;             // 0–100
}
```

---

## Task Types

| Task | Description |
|------|-------------|
| `clarify_client_need` | Extract structure from ambiguous client description |
| `generate_mission_brief` | Full structured mission brief |
| `generate_client_questions` | Clarification questions for the client |
| `define_success_criteria` | Mission success criteria and KPIs |
| `prepare_mission_scope` | Scope document for project kickoff |

---

## API (MissionOS Platform)

### Form mode

```bash
POST /api/agents/tiger
Authorization: session cookie (oppdrag_session)
Content-Type: application/json

{
  "input": {
    "clientNeed": "We need someone to build a RAG pipeline on our internal docs",
    "industry": "Finance",
    "budget": "60–80k€"
  },
  "context": {
    "missionId": "mss_01j..."
  }
}
```

**Response**
```json
{
  "success": true,
  "agentRunId": "run_01j...",
  "agentKey": "tiger",
  "output": {
    "summary": "Mission de construction d'un pipeline RAG...",
    "objectives": ["Indexer les 3 000 documents internes", "..."],
    "deliverables": ["Pipeline RAG fonctionnel", "..."],
    "clientQuestions": ["Quel format sont vos documents ?", "..."],
    "confidenceScore": 72
  },
  "requiresHumanReview": false
}
```

### Chat mode

```bash
POST /api/agents/tiger/chat
{
  "message": "Mon client veut de l'IA mais il n'est pas clair",
  "conversationId": "conv_01j..."   // omit to start new conversation
}
```

### Task mode

```bash
POST /api/agents/tiger/tasks
{
  "taskType": "generate_client_questions",
  "instruction": "Génère 5 questions précises pour ce client banque",
  "input": { "clientNeed": "..." }
}
```

---

## Mock mode

Tiger J. works offline with no LLM key configured. Set `LLM_PROVIDER=mock` (or omit it) and the agent returns a realistic mock output with `_mock: true` in the payload. Build never breaks.

---

## Security & Human Review

Tiger J. does **not** require human review by default — its output is advisory and non-destructive. However, all outputs are persisted to `AgentRun` and `AgentArtifact` in the MissionOS database, with full audit trail.

Human review can be forced by the platform operator at any time.

---

## Part of MissionOS

Tiger J. is one of 7 AI agents in the MissionOS platform:

| Agent | Role |
|-------|------|
| **Tiger J.** | Mission Discovery Lead |
| Tex W. | Talent Intelligence Lead |
| Mefisto | Risk & Compliance Lead |
| Kit C. | Proof-of-Skill Lead |
| Montales | Mission Success Lead |
| Njinga | Growth & Market Signals Lead |
| Zetian | Product Engineering Lead |

---

## Repository scope

This public repository documents an agent interface in the MissionOS ecosystem. The proprietary implementation and platform runtime are not distributed here. API examples describe the platform contract, not a standalone hosted service or a verified performance benchmark.

Generated outputs are advisory and should be checked against the original requirements and supporting evidence.

Related documentation: [Oppdrag.tech GitHub profile](https://github.com/ForOppdrag) · [Company website](https://oppdrag.tech/).

## License

`UNLICENSED` — Implementation is proprietary to [Oppdrag](https://oppdrag.tech).  
This repository exposes the public TypeScript interface and API documentation only.  
Contact **team@oppdrag.tech** to access the MissionOS platform.
