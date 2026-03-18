/**
 * System prompt builder for wisp personas.
 *
 * Composes a system prompt from the persona definition that
 * instructs the LLM to stay in character, keep responses
 * short, and respect the relationship dynamics.
 */
import type { WispPersona } from './personas.js';
/**
 * Build a system prompt that fully describes a wisp persona
 * for the LLM to role-play during chat.
 */
export declare function buildWispSystemPrompt(persona: WispPersona, allPersonaNames: string[]): string;
/**
 * Build a short context message describing who just sent a message,
 * so the LLM knows which relationship dynamics to apply.
 */
export declare function buildContextMessage(senderName: string, persona: WispPersona): string;
//# sourceMappingURL=wisp-prompts.d.ts.map