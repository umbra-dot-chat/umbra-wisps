/**
 * Autonomous conversation loop between wisps.
 *
 * Periodically picks two random befriended wisps and has one
 * initiate a conversation with the other via LLM-generated opener.
 * Also periodically sends messages in group chats.
 */
import type { Wisp } from './wisp.js';
export declare class ConversationLoop {
    private getWisps;
    private timer;
    private running;
    private tickCount;
    constructor(getWisps: () => Wisp[]);
    start(): void;
    stop(): void;
    private scheduleNext;
    private tick;
    private dmTick;
    private groupTick;
}
//# sourceMappingURL=conversation-loop.d.ts.map