/**
 * WispOrchestrator -- spawns and manages a swarm of Wisp instances.
 *
 * Handles lifecycle (start/stop), persona assignment, and provides
 * a status summary for monitoring.
 */
import { Wisp } from './wisp.js';
import { type WispPersona } from './personas.js';
import { type CommunityInfo, type RecentMessage } from './community-activity.js';
import { type WispShift } from './presence-scheduler.js';
import './scenarios/dm-conversation.js';
import './scenarios/group-chat.js';
import './scenarios/friend-storm.js';
import './scenarios/debate.js';
import './scenarios/community-chat.js';
export interface OrchestratorConfig {
    relayUrl: string;
    ollamaUrl: string;
    model: string;
    count: number;
    dataDir: string;
    httpPort: number;
}
export declare class WispOrchestrator {
    private wisps;
    private llm;
    private config;
    private conversationLoop;
    private communityActivity;
    private presenceScheduler;
    private babbleLibrary;
    private voiceHandlers;
    private httpServer;
    private _running;
    constructor(config: OrchestratorConfig);
    get running(): boolean;
    start(): Promise<void>;
    stop(): Promise<void>;
    spawnWisp(persona: WispPersona, allNames: string[]): Promise<Wisp>;
    /**
     * Coordinate group responses: 1-2 random wisps reply to each group message.
     * 10% chance no wisp responds (feels natural). Only the first wisp
     * alphabetically coordinates to avoid duplicate responses.
     */
    private handleGroupResponse;
    /** Max wisps that can be in voice channels simultaneously */
    private static MAX_VOICE_PARTICIPANTS;
    /**
     * Handle a group call invite for a wisp. Creates/reuses a VoiceBabbleHandler
     * and joins the existing room by roomId. Only voice calls are supported.
     * Caps concurrent voice participants to MAX_VOICE_PARTICIPANTS.
     */
    private handleGroupCallInvite;
    /**
     * Trigger wisp group responses from an external source (e.g. Ghost bot).
     * Picks 1-2 random wisps that have the group and are not the sender.
     */
    triggerGroupResponse(senderDid: string, senderName: string, text: string, groupId: string): void;
    /** Pick 1-2 random wisps (excluding sender) and schedule staggered responses. */
    private dispatchGroupResponders;
    getWisp(name: string): Wisp | undefined;
    getWisps(): Wisp[];
    /** Have all wisps befriend each other via mutual friend requests. */
    befriendAll(): Promise<void>;
    /** Have all wisps send friend requests to a real user DID. */
    befriendUser(userDid: string): Promise<void>;
    /** Create a group with all wisps and optionally a real user. */
    createGroup(name: string, creatorName: string, userDid?: string): Promise<string>;
    /** Register a community for wisp activity */
    addCommunity(info: CommunityInfo, sendFn: (wispDid: string, communityId: string, channelId: string, channelName: string, senderDisplayName: string, content: string, replyToId?: string) => void, reactionFn: (wispDid: string, communityId: string, channelId: string, messageId: string, emoji: string) => void): void;
    /** Remove a community from wisp activity */
    removeCommunity(communityId: string): void;
    /** Track a community message for reply/reaction context */
    trackCommunityMessage(communityId: string, msg: RecentMessage): void;
    /** Run a named scenario. */
    runScenario(name: string): Promise<{
        success: boolean;
        error?: string;
    }>;
    /** List registered scenario names. */
    getAvailableScenarios(): string[];
    /** Enable shift-based presence scheduling for wisps. */
    enablePresenceScheduling(): void;
    /** Get presence scheduler status (shifts, online/offline lists). */
    getPresenceStatus(): {
        online: string[];
        offline: string[];
        shifts: WispShift[];
    } | null;
    /** Join wisps to a voice channel. If no names given, pick 2-3 random wisps. */
    joinVoice(channelId: string, wispNames?: string[]): Promise<string[]>;
    /** Remove wisps from voice channels. If no names given, remove all. */
    leaveVoice(wispNames?: string[]): string[];
    /** Get which wisps are currently in voice channels. */
    getVoiceStatus(): {
        channels: {
            channelId: string;
            wisps: string[];
        }[];
    };
    private getAllWispNames;
    getStatus(): {
        running: boolean;
        wispCount: number;
        wisps: {
            name: string;
            did: string;
            running: boolean;
            friends: number;
        }[];
    };
}
//# sourceMappingURL=orchestrator.d.ts.map