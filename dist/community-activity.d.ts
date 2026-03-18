/**
 * Community Activity Engine -- sustained autonomous wisp posting in communities.
 *
 * Manages channel-aware posting, wisp-to-wisp replies, reactions,
 * and natural timing variation (clusters + quiet periods).
 */
import { EventEmitter } from 'events';
import type { Wisp } from './wisp.js';
export interface CommunityInfo {
    communityId: string;
    name: string;
    channels: ChannelInfo[];
    members: MemberInfo[];
}
export interface ChannelInfo {
    id: string;
    name: string;
    type: 'text' | 'voice' | 'announcement';
    categoryName?: string;
}
export interface MemberInfo {
    did: string;
    displayName: string;
}
/** Recent message tracking for replies/reactions */
export interface RecentMessage {
    messageId: string;
    channelId: string;
    senderDid: string;
    senderName: string;
    content: string;
    timestamp: number;
}
export declare class CommunityActivity extends EventEmitter {
    private wisps;
    private generateMessage;
    private sendToRelay;
    private sendReactionToRelay;
    private communities;
    private recentMessages;
    private activityTimer;
    private running;
    constructor(wisps: () => Wisp[], generateMessage: (wisp: Wisp, channelName: string, replyContext?: string) => Promise<string>, sendToRelay: (wispDid: string, communityId: string, channelId: string, channelName: string, senderDisplayName: string, content: string, replyToId?: string) => void, sendReactionToRelay: (wispDid: string, communityId: string, channelId: string, messageId: string, emoji: string) => void);
    /** Register a community for activity */
    addCommunity(info: CommunityInfo): void;
    /** Remove a community from activity tracking */
    removeCommunity(communityId: string): void;
    /** Track a received community message for reply/reaction targeting */
    trackMessage(communityId: string, msg: RecentMessage): void;
    /** Start the activity loop */
    start(): void;
    /** Stop all activity */
    stop(): void;
    /** Schedule the next activity (message or reaction) */
    private scheduleNext;
    /** Perform one community activity (message or reaction) */
    private doActivity;
    /** Send a message to a community channel */
    private doMessage;
    /** React to a recent message in a community */
    private doReaction;
    /** Pick a wisp to post, slightly weighted by best channel affinity */
    private pickWispForCommunity;
    /** Pick the best channel for a wisp based on persona interests */
    private pickChannel;
    /** Match wisp interests to channel names for affinity scoring */
    private channelAffinity;
}
//# sourceMappingURL=community-activity.d.ts.map