/**
 * Core Wisp class -- persona-driven AI agent on the Umbra relay.
 *
 * Manages identity, relay connection, friendships, encrypted messaging,
 * and LLM-powered conversation with history tracking.
 */
import { RelayClient } from './relay-client.js';
import type { WispIdentity } from './identity-store.js';
import type { WispPersona } from './personas.js';
import { type WispLLMClient } from './llm-client.js';
import type { BabbleLibrary } from './calls/babble-library.js';
export interface WispFriend {
    did: string;
    displayName: string;
    signingKey: string;
    encryptionKey: string;
    conversationId: string;
}
export interface WispGroup {
    groupId: string;
    groupName: string;
    groupKey: string;
    members: {
        did: string;
        displayName: string;
    }[];
    conversationId: string;
}
export declare class Wisp {
    readonly identity: WispIdentity;
    readonly persona: WispPersona;
    private relay;
    private llm;
    private callHandler;
    private friends;
    private groups;
    private conversationHistory;
    private systemPrompt;
    private allPersonaNames;
    private dataDir;
    private _running;
    private presenceInterval;
    /** Callback invoked on user messages (for reactions/LLM). */
    onUserMessage?: (senderDid: string, messageId: string, conversationId: string) => void;
    /** Callback invoked on group messages from non-wisps (for group response). */
    onGroupMessage?: (senderDid: string, senderName: string, text: string, groupId: string) => void;
    /** Callback invoked when a group call invite is received for a group this wisp belongs to. */
    onGroupCallInvite?: (groupId: string, roomId: string, callId: string, callType: 'voice' | 'video') => void;
    constructor(identity: WispIdentity, persona: WispPersona, relayUrl: string, llm: WispLLMClient, allPersonaNames: string[], dataDir?: string);
    get running(): boolean;
    get friendCount(): number;
    get did(): string;
    get name(): string;
    /** Expose relay client for voice handler wiring. */
    get relayClient(): RelayClient;
    /** Expose identity for voice handler construction. */
    get wispIdentity(): WispIdentity;
    /** Set the babble library for natural-sounding call audio. */
    setBabbleLibrary(lib: BabbleLibrary): void;
    start(): Promise<void>;
    stop(): void;
    private broadcastPresence;
    private sendPresenceAck;
    sendFriendRequest(toDid: string): void;
    hasFriend(did: string): boolean;
    addFriend(friend: WispFriend): void;
    getFriend(did: string): WispFriend | undefined;
    getGroup(groupId: string): WispGroup | undefined;
    getGroups(): WispGroup[];
    sendMessage(toDid: string, text: string): Promise<void>;
    sendTypingIndicator(toDid: string, isTyping: boolean): void;
    sendReaction(toDid: string, messageId: string, emoji: string): void;
    initiateCall(toDid: string, callType?: 'voice' | 'video'): void;
    sendGroupMessage(groupId: string, text: string): void;
    /** Add this wisp to a group directly (used by orchestrator). */
    addGroup(group: WispGroup): void;
    /** Send a raw envelope via this wisp's relay (used by orchestrator). */
    sendRawEnvelope(toDid: string, envelope: object): void;
    generateResponse(senderName: string, text: string, conversationId: string): Promise<string>;
    private appendHistory;
    private handleRelayMessage;
    private handleIncomingEnvelope;
    private handleFriendRequest;
    private handleFriendResponse;
    private handleEncryptedMessage;
    private handleGroupInvite;
    private sendGroupIntroduction;
    private handleGroupMessage;
    /** Generate a response and send it to a group. */
    generateAndSendGroupMessage(senderName: string, text: string, groupId: string): Promise<void>;
    private handleGroupCallInvite;
    private get statePath();
    private loadPersistedState;
    persistState(): void;
}
//# sourceMappingURL=wisp.d.ts.map