/**
 * Wisp persona definitions.
 *
 * Each persona defines a unique personality, speech pattern,
 * and relationship map to other wisps. These drive both the
 * system prompts sent to the LLM and the behavioral rules
 * for autonomous wisp interactions.
 */
export interface WispPersona {
    /** Display name used in chat */
    name: string;
    /** Short title / role description */
    title: string;
    /** Seed for deterministic avatar generation */
    avatarSeed: string;
    /** Core personality description for the LLM */
    personality: string;
    /** Behavioral quirks the LLM should exhibit */
    quirks: string[];
    /** Topics this wisp gravitates toward */
    interests: string[];
    /** How this wisp talks */
    speechPattern: string;
    /** Signature emoji */
    emoji: string;
    /** Emojis this wisp uses for reactions */
    reactionEmojis: string[];
    /** Map of other wisp names to relationship descriptions */
    relationships: Record<string, string>;
}
export declare const DEFAULT_PERSONAS: WispPersona[];
//# sourceMappingURL=personas.d.ts.map