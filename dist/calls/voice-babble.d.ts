/**
 * VoiceBabbleHandler -- Manages a wisp's participation in a community
 * voice channel. Joins the relay call room, establishes a WebRTC mesh
 * with other participants, and plays babble audio clips with natural
 * pauses between them.
 *
 * Audio pipeline:
 *   BabbleLibrary clip (MP3) -> FFmpeg decode -> Int16Array PCM
 *   -> RTCAudioSource.onData() 10ms frames -> VP8/Opus -> RTP
 */
import { EventEmitter } from 'events';
import type { RelayClient } from '../relay-client.js';
import type { WispIdentity } from '../identity-store.js';
import type { BabbleLibrary } from './babble-library.js';
/** Pre-load wrtc asynchronously (call during init). */
export declare function preloadWrtc(): Promise<boolean>;
/**
 * Manages a wisp's participation in a community voice channel.
 * Joins the relay room, establishes WebRTC mesh with other participants,
 * and plays babble audio clips with natural pauses between them.
 */
export declare class VoiceBabbleHandler extends EventEmitter {
    private identity;
    private relay;
    private babbleLibrary;
    private wispName;
    private roomId;
    private channelId;
    private peers;
    private audioSource;
    private audioTrack;
    private feedTimeout;
    private babbleTimeout;
    private currentClipSamples;
    private sampleOffset;
    private active;
    private ffmpegPath;
    private silenceFrame;
    private feedStartTime;
    private feedTickCount;
    private firstBabbleAfterJoin;
    constructor(identity: WispIdentity, relay: RelayClient, babbleLibrary: BabbleLibrary, wispName: string);
    get inChannel(): boolean;
    get currentChannelId(): string | null;
    /**
     * Join a community voice channel.
     * Sends create_call_room to relay, then join_call_room once
     * roomId is received via callRoomCreated event.
     */
    joinChannel(channelId: string): Promise<void>;
    /**
     * Join an existing call room by roomId (e.g. from a group_call_invite).
     * Skips create_call_room and directly sends join_call_room.
     */
    joinRoom(roomId: string, channelId?: string): Promise<void>;
    /** Leave the current voice channel. */
    leaveChannel(): void;
    /**
     * Handle relay messages related to voice channels.
     * Route to the appropriate handler based on event type.
     */
    handleCallEvent(event: {
        type: string;
        payload: any;
    }): void;
    private onRoomCreated;
    private onParticipantJoined;
    private onParticipantLeft;
    private onSignalForward;
    /** Create a WebRTC connection to a peer and send an offer. */
    private createOffer;
    /** Handle an incoming WebRTC offer from a peer. */
    private handleOffer;
    /** Handle an incoming WebRTC answer. */
    private handleAnswer;
    /** Handle an incoming ICE candidate. */
    private handleIceCandidate;
    /** Create a peer connection with the audio track attached. */
    private createPeerConnection;
    /** Initialize RTCAudioSource and start drift-compensating frame feed. */
    private initAudioFeed;
    /** Feed one 10ms audio frame: silence when idle, PCM when playing. */
    private feedFrame;
    /**
     * Schedule the next babble clip after a natural pause.
     * First clip after joining uses a short delay (0.5-2s) so the wisp
     * starts speaking quickly. Subsequent clips use 3-15s pauses.
     */
    private scheduleNextBabble;
    /** Load and decode the next babble clip, then begin playing it. */
    private playNextClip;
    /**
     * Decode an audio file to raw PCM samples via FFmpeg.
     * Returns Int16Array of mono 48kHz 16-bit samples.
     */
    private decodeToPCM;
    private cleanupPeers;
    private stopAudioFeed;
}
//# sourceMappingURL=voice-babble.d.ts.map