/**
 * Emoji reaction system for wisps.
 *
 * When a user message arrives, 1-2 random wisps who are friends
 * with the sender may react with an emoji from their persona's set.
 */
import type { Wisp } from './wisp.js';
/**
 * Randomly trigger 1-2 wisps to react to a user message.
 * Excludes the sender and only includes wisps who are friends.
 */
export declare function maybeReact(wisps: Wisp[], senderDid: string, messageId: string): void;
//# sourceMappingURL=reactions.d.ts.map